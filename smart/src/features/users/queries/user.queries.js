
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { userService } from "../services/user.service";
import { useUsersStore } from "../store/users.store";

export const userKeys = {
  all: ["users"],
  list: () => ["users", "list"],
  roles: () => ["users", "roles"],
};

export const useUsersQuery = () =>
  useQuery({ queryKey: userKeys.list(), queryFn: userService.list });

export const useRolesQuery = () =>
  useQuery({
    queryKey: userKeys.roles(),
    queryFn: userService.listRoles,
    staleTime: 5 * 60 * 1000,
  });

export const useCreateUserMutation = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: userService.createWithDepartment,
    onSuccess: (newUser) => {
      useUsersStore.getState().addSessionUser(newUser);
      qc.invalidateQueries({ queryKey: userKeys.list() });
    },
  });
};

export const useVerifyUserMutation = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: userService.verify,
    onSuccess: (_res, vars) => {
      useUsersStore.getState().markSessionUserVerified(vars);
      qc.setQueryData(userKeys.list(), (old = []) =>
        old.map((u) =>
          u.employeeId === vars.employeeId &&
          (u.tenantId == null || vars.tenantId == null || Number(u.tenantId) === Number(vars.tenantId))
            ? { ...u, isVerified: true }
            : u
        )
      );
      qc.invalidateQueries({ queryKey: userKeys.list() });
    },
  });
};

export const useCreateRoleMutation = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: userService.createRole,
    onSuccess: () => qc.invalidateQueries({ queryKey: userKeys.roles() }),
  });
};