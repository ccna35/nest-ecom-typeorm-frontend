import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import ConfirmDialog from "../components/ConfirmDialog";
import ErrorState from "../components/ErrorState";
import LoadingState from "../components/LoadingState";
import SectionHeader from "../components/SectionHeader";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Select } from "../components/ui/select";
import { type UserUpdateInput, userCreateSchema } from "../models/user";
import { useUsersStore } from "../stores/usersStore";

const updateFormSchema = z.object({
  id: z.string().uuid("User ID is required"),
  email: z.string().email().optional().or(z.literal("")),
  name: z.string().max(120).optional().or(z.literal("")),
  password: z.string().min(6).max(72).optional().or(z.literal("")),
  role: z.enum(["admin", "customer"]).optional().or(z.literal("")),
  status: z.enum(["keep", "active", "inactive"]).optional(),
});

type CreateFormValues = z.infer<typeof userCreateSchema>;
type UpdateFormValues = z.infer<typeof updateFormSchema>;

export default function UsersPage() {
  const { items, loading, error, load, createUser, updateUser, removeUser } =
    useUsersStore();

  const createForm = useForm<CreateFormValues>({
    resolver: zodResolver(userCreateSchema),
    defaultValues: {
      email: "",
      name: "",
      password: "",
      role: "customer",
    },
  });

  const updateForm = useForm<UpdateFormValues>({
    resolver: zodResolver(updateFormSchema),
    defaultValues: {
      id: "",
      email: "",
      name: "",
      password: "",
      role: "",
      status: "keep",
    },
  });

  useEffect(() => {
    if (!items.length) {
      void load();
    }
  }, [items.length, load]);

  const handleCreate = createForm.handleSubmit(async (values) => {
    await createUser(values);
    createForm.reset({ email: "", name: "", password: "", role: "customer" });
  });

  const handleUpdate = updateForm.handleSubmit(async (values) => {
    const { id, status, ...payload } = values;
    const cleaned = Object.fromEntries(
      Object.entries(payload).filter(
        ([, value]) => value !== "" && value !== undefined,
      ),
    ) as UserUpdateInput;
    if (status === "active") {
      cleaned.isActive = true;
    }
    if (status === "inactive") {
      cleaned.isActive = false;
    }
    await updateUser(id, cleaned);
    updateForm.reset();
  });

  return (
    <div className="flex flex-col gap-10">
      <SectionHeader
        title="Users"
        subtitle="Manage customers and admin accounts."
      />

      <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
        <Card>
          <CardHeader>
            <CardTitle>New User</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="flex flex-col gap-4" onSubmit={handleCreate}>
              <div className="flex flex-col gap-2">
                <Label htmlFor="user-email">Email</Label>
                <Input id="user-email" {...createForm.register("email")} />
                {createForm.formState.errors.email ? (
                  <p className="text-xs text-red-600">
                    {createForm.formState.errors.email.message}
                  </p>
                ) : null}
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="user-name">Name</Label>
                <Input id="user-name" {...createForm.register("name")} />
                {createForm.formState.errors.name ? (
                  <p className="text-xs text-red-600">
                    {createForm.formState.errors.name.message}
                  </p>
                ) : null}
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="user-password">Password</Label>
                <Input
                  id="user-password"
                  type="password"
                  {...createForm.register("password")}
                />
                {createForm.formState.errors.password ? (
                  <p className="text-xs text-red-600">
                    {createForm.formState.errors.password.message}
                  </p>
                ) : null}
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="user-role">Role</Label>
                <Select id="user-role" {...createForm.register("role")}>
                  <option value="admin">Admin</option>
                  <option value="customer">Customer</option>
                </Select>
              </div>
              <Button type="submit" disabled={loading}>
                Create user
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Update User</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="flex flex-col gap-4" onSubmit={handleUpdate}>
              <div className="flex flex-col gap-2">
                <Label htmlFor="user-id">User ID</Label>
                <Input id="user-id" {...updateForm.register("id")} />
                {updateForm.formState.errors.id ? (
                  <p className="text-xs text-red-600">
                    {updateForm.formState.errors.id.message}
                  </p>
                ) : null}
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="user-email-update">Email</Label>
                <Input
                  id="user-email-update"
                  {...updateForm.register("email")}
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="user-name-update">Name</Label>
                <Input id="user-name-update" {...updateForm.register("name")} />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="user-password-update">Password</Label>
                <Input
                  id="user-password-update"
                  type="password"
                  {...updateForm.register("password")}
                />
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="user-role-update">Role</Label>
                  <Select
                    id="user-role-update"
                    {...updateForm.register("role")}
                  >
                    <option value="">No change</option>
                    <option value="admin">Admin</option>
                    <option value="customer">Customer</option>
                  </Select>
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="user-status">Status</Label>
                  <Select id="user-status" {...updateForm.register("status")}>
                    <option value="keep">No change</option>
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </Select>
                </div>
              </div>
              <Button type="submit" variant="secondary" disabled={loading}>
                Update user
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>

      {loading ? <LoadingState label="Updating users..." /> : null}
      {error ? <ErrorState message={error} onRetry={load} /> : null}

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>User List</CardTitle>
            <Badge>{items.length} total</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            {items.map((user) => (
              <div
                key={user.id}
                className="rounded-2xl border border-black/5 bg-white/80 p-4 shadow-sm"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-semibold">{user.name}</p>
                    <p className="text-xs text-black/50">{user.email}</p>
                    <p className="text-xs text-black/50">
                      Role: {user.role ?? "unknown"}
                    </p>
                  </div>
                  <ConfirmDialog
                    title="Delete user"
                    description="This will permanently remove the user account."
                    confirmLabel="Delete"
                    onConfirm={() => removeUser(user.id)}
                  >
                    <Button size="sm" variant="ghost">
                      Remove
                    </Button>
                  </ConfirmDialog>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
