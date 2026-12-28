// Turns any API / network error into readable messages and classifies
// access / authentication / network failures consistently across pages.

const FORBIDDEN_MESSAGE_RE =
  /\b(forbidden|access\s*denied|permiss?ion\s*(?:denied|not\s*allowed)|permisson\s*(?:denied|not\s*allowed)|insufficient\s*permissions?|no\s*permission|not\s*allowed|not\s*authorized|unauthorized|super\s*admin|admin\s*only|tenant\s*admin|only\s+.*\badmin\b|perform\s+(?:this\s+)?operations?|perform\s+(?:this\s+)?action|don'?t\s*have\s*(?:the\s*)?(?:access|permission)|do\s*not\s*have\s*(?:the\s*)?(?:access|permission)|no\s*access|restricted|role\s*required|privilege)\b/i;

const EXPLICIT_FORBIDDEN_ON_401_RE =
  /\b(forbidden|access\s*denied|permiss?ion\s*(?:denied|not\s*allowed)|permisson\s*(?:denied|not\s*allowed)|insufficient\s*permissions?|no\s*permission|not\s*allowed|not\s*authorized\s+to\b|super\s*admin|admin\s*only|tenant\s*admin|only\s+.*\badmin\b|perform\s+(?:this\s+)?operations?|perform\s+(?:this\s+)?action|don'?t\s*have\s*(?:the\s*)?(?:access|permission)|do\s*not\s*have\s*(?:the\s*)?(?:access|permission)|no\s*access|role\s*required|privilege)\b/i;

const AUTH_MESSAGE_RE =
  /\b(not\s*logged\s*in|unauthenticated|token\s*(?:is\s*)?(?:expired|invalid|missing|required)|invalid\s*(?:or\s*expired\s*)?token|session\s*(?:has\s*)?expired|jwt\s*(?:expired|malformed|invalid)|login\s*required)\b/i;

export function extractServerErrorMessage(error) {
  if (!error) return "";
  if (typeof error === "string") return error.trim();

  const data = error?.response?.data;

  if (typeof data === "string" && data.trim()) {
    return data.trim();
  }

  const message =
    data?.error || data?.message || data?.detail || data?.msg || "";

  if (typeof message === "string" && message.trim()) {
    return message.trim();
  }

  if (
    typeof error?.message === "string" &&
    error.message.trim() &&
    !/^Request failed with status code \d+$/i.test(error.message.trim())
  ) {
    return error.message.trim();
  }

  return "";
}

export function getApiErrorMessage(
  error,
  fallback = "Something went wrong. Please try again."
) {
  const serverMessage = extractServerErrorMessage(error);
  if (serverMessage) return serverMessage;

  return error?.message || fallback;
}

export function getApiErrorStatus(error) {
  const status = error?.response?.status ?? error?.status;
  return typeof status === "number" ? status : null;
}

export function classifyApiError(error) {
  if (!error) return "error";

  const status = getApiErrorStatus(error);
  const message = extractServerErrorMessage(error) || error?.message || "";

  if (status === 401) {
    if (!AUTH_MESSAGE_RE.test(message) && EXPLICIT_FORBIDDEN_ON_401_RE.test(message)) {
      return "forbidden";
    }
    return "auth";
  }
  if (status === 403) return "forbidden";

  if (AUTH_MESSAGE_RE.test(message)) return "auth";
  if (FORBIDDEN_MESSAGE_RE.test(message)) return "forbidden";

  if (
    error?.code === "ERR_NETWORK" ||
    /network\s*error|failed\s*to\s*fetch/i.test(message)
  ) {
    return "network";
  }

  return "error";
}

export function isAccessDeniedError(error) {
  const type = classifyApiError(error);
  return type === "forbidden" || type === "auth";
}

export function getApiErrorInfo(
  error,
  {
    resourceLabel = "this section",
    actionLabel = "",
    fallback = "Something went wrong. Please try again.",
  } = {}
) {
  const status = getApiErrorStatus(error);
  const serverMessage = extractServerErrorMessage(error);
  const type = classifyApiError(error);

  if (type === "forbidden") {
    const defaultMessage = actionLabel
      ? `You don't have permission to ${actionLabel}. Please contact your administrator if you need access.`
      : `You don't have permission to access ${resourceLabel}. Please contact your administrator if you need access.`;

    return {
      type,
      status: status ?? 403,
      isAccessDenied: true,
      title: "Access restricted",
      message: defaultMessage,
      serverMessage,
    };
  }

  if (type === "auth") {
    return {
      type,
      status: status ?? 401,
      isAccessDenied: true,
      title: "Authentication required",
      message:
        "Your session was not accepted or has expired. Please log out and sign in again.",
      serverMessage,
    };
  }

  if (type === "network") {
    return {
      type,
      status,
      isAccessDenied: false,
      title: "Connection problem",
      message:
        "Unable to reach the server right now. Check your network connection and try again.",
      serverMessage,
    };
  }

  return {
    type: "error",
    status,
    isAccessDenied: false,
    title: actionLabel
      ? `Unable to ${actionLabel}`
      : `Unable to load ${resourceLabel}`,
    message: serverMessage || error?.message || fallback,
    serverMessage: serverMessage && serverMessage !== fallback ? serverMessage : "",
  };
}

// Skip retries on client/auth/permission errors so access errors appear immediately.
export function shouldRetryQuery(failureCount, error) {
  const status = getApiErrorStatus(error);

  if (status === 400 || status === 401 || status === 403 || status === 404) {
    return false;
  }

  if (isAccessDeniedError(error)) {
    return false;
  }

  return failureCount < 2;
}
