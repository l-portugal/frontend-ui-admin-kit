import React, { useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft } from "lucide-react";
import { Button } from "../../../../shared/components/ui/button";
import { Input } from "../../../../shared/components/ui/input";
import { Checkbox } from "../../../../shared/components/ui/checkbox";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../../../../shared/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../../shared/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../../../shared/components/ui/tabs";
import { editarUsuarioSchema, type EditarUsuarioFormValues } from "../schemas/usuarioSchema";
import { useUsuariosStore } from "../stores/usuariosStore";

const ROLES = [
  { value: "Administrador", label: "Administrador" },
  { value: "Operador", label: "Operador" },
  { value: "Soporte", label: "Soporte" },
  { value: "Solo lectura", label: "Solo lectura" },
];

const GRUPOS = [
  { value: "Ventas", label: "Ventas" },
  { value: "Soporte", label: "Soporte" },
  { value: "Administración", label: "Administración" },
  { value: "Operaciones", label: "Operaciones" },
  { value: "Marketing", label: "Marketing" },
];

const ESTADOS = [
  { value: "Activo", label: "Activo" },
  { value: "Inactivo", label: "Inactivo" },
];

export function EditarUsuario() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const usuarios = useUsuariosStore((s) => s.usuarios);
  const updateUsuario = useUsuariosStore((s) => s.updateUsuario);
  const usuario = id ? usuarios.find((u) => u.id === Number(id)) ?? null : null;

  const form = useForm<EditarUsuarioFormValues>({
    resolver: zodResolver(editarUsuarioSchema),
    defaultValues: {
      usuario: "",
      nombre: "",
      apellido: "",
      email: "",
      cambiarPassword: false,
      password: "",
      confirmarPassword: "",
      roles: [],
      grupos: [],
      estado: "Activo",
    },
  });

  useEffect(() => {
    if (usuario) {
      form.reset({
        usuario: usuario.usuario,
        nombre: usuario.nombre,
        apellido: usuario.apellido,
        email: usuario.email,
        cambiarPassword: false,
        password: "",
        confirmarPassword: "",
        roles: usuario.roles ?? [],
        grupos: usuario.grupos ?? [],
        estado: usuario.estado,
      });
    }
  }, [usuario, form]);

  const cambiarPassword = form.watch("cambiarPassword");

  async function onSubmit(values: EditarUsuarioFormValues) {
    if (!id) return;
    const updated = await updateUsuario(Number(id), {
      usuario: values.usuario,
      nombre: values.nombre,
      apellido: values.apellido,
      email: values.email,
      estado: values.estado,
      roles: values.roles,
      grupos: values.grupos,
      ...(values.cambiarPassword && values.password
        ? { password: values.password }
        : {}),
    });
    if (updated) navigate(`/usuarios/${id}`);
  }

  if (id && !usuario) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              to="/usuarios"
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400 transition-colors"
              aria-label="Volver a usuarios"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
                Usuario no encontrado
              </h1>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                No se puede editar un usuario inexistente.
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <Link
            to="/usuarios"
            className="text-blue-600 dark:text-blue-400 hover:underline text-sm font-medium"
          >
            Volver al listado
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link
            to={id ? `/usuarios/${id}` : "/usuarios"}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400 transition-colors"
            aria-label="Volver"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
              Editar usuario
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Modificar datos de{" "}
              {usuario
                ? `${usuario.nombre} ${usuario.apellido}`.trim()
                : "usuario"}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col">
            <Tabs defaultValue="general" className="w-full">
              <div className="border-b border-gray-200 dark:border-gray-700 px-6 pt-4">
                <TabsList className="w-full sm:w-auto">
                  <TabsTrigger value="general">General</TabsTrigger>
                  <TabsTrigger value="roles">Roles</TabsTrigger>
                  <TabsTrigger value="grupos">Grupos</TabsTrigger>
                </TabsList>
              </div>
              <div className="p-6">
                <TabsContent value="general" className="mt-0 space-y-6">
                  <div>
                    <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-3">
                      Datos del usuario
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                      Información básica y estado de la cuenta.
                    </p>
                    <div className="grid gap-6 sm:grid-cols-2">
                      <FormField
                        control={form.control}
                        name="usuario"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Usuario (login)</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="ej: jperez"
                                autoComplete="username"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="nombre"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Nombre</FormLabel>
                            <FormControl>
                              <Input placeholder="Juan" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="apellido"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Apellido</FormLabel>
                            <FormControl>
                              <Input placeholder="Pérez" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem className="mt-6">
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <Input
                              type="email"
                              placeholder="usuario@example.com"
                              autoComplete="email"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="cambiarPassword"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-center gap-2 space-y-0 mt-6">
                          <FormControl>
                            <Checkbox
                              checked={field.value}
                              onCheckedChange={field.onChange}
                            />
                          </FormControl>
                          <FormLabel
                            className="font-normal cursor-pointer"
                            onClick={() => field.onChange(!field.value)}
                          >
                            Cambiar contraseña
                          </FormLabel>
                        </FormItem>
                      )}
                    />
                    {cambiarPassword && (
                      <div className="grid gap-6 sm:grid-cols-2 mt-6">
                        <FormField
                          control={form.control}
                          name="password"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Nueva contraseña</FormLabel>
                              <FormControl>
                                <Input
                                  type="password"
                                  placeholder="••••••••"
                                  autoComplete="new-password"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="confirmarPassword"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Confirmar contraseña</FormLabel>
                              <FormControl>
                                <Input
                                  type="password"
                                  placeholder="••••••••"
                                  autoComplete="new-password"
                                  {...field}
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                    )}
                    <FormField
                      control={form.control}
                      name="estado"
                      render={({ field }) => (
                        <FormItem className="max-w-xs mt-6">
                          <FormLabel>Estado</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Seleccionar estado" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {ESTADOS.map((e) => (
                                <SelectItem key={e.value} value={e.value}>
                                  {e.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </TabsContent>

                <TabsContent value="roles" className="mt-0">
                  <div>
                    <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-1">
                      Gestión de roles
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                      Asigná ninguno o varios roles a este usuario.
                    </p>
                    <FormField
                      control={form.control}
                      name="roles"
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <div className="flex flex-wrap gap-4 rounded-md border border-gray-200 dark:border-gray-700 p-4 bg-gray-50/50 dark:bg-gray-800/50">
                              {ROLES.map((r) => (
                                <FormItem
                                  key={r.value}
                                  className="flex flex-row items-center gap-2 space-y-0"
                                >
                                  <FormControl>
                                    <Checkbox
                                      checked={field.value.includes(r.value)}
                                      onCheckedChange={(checked) => {
                                        if (checked === true) {
                                          field.onChange([...field.value, r.value]);
                                        } else {
                                          field.onChange(
                                            field.value.filter((v) => v !== r.value)
                                          );
                                        }
                                      }}
                                    />
                                  </FormControl>
                                  <FormLabel className="font-normal cursor-pointer">
                                    {r.label}
                                  </FormLabel>
                                </FormItem>
                              ))}
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </TabsContent>

                <TabsContent value="grupos" className="mt-0">
                  <div>
                    <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-1">
                      Gestión de grupos
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                      Asociá este usuario a ninguno o varios grupos.
                    </p>
                    <FormField
                      control={form.control}
                      name="grupos"
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <div className="flex flex-wrap gap-4 rounded-md border border-gray-200 dark:border-gray-700 p-4 bg-gray-50/50 dark:bg-gray-800/50">
                              {GRUPOS.map((g) => (
                                <FormItem
                                  key={g.value}
                                  className="flex flex-row items-center gap-2 space-y-0"
                                >
                                  <FormControl>
                                    <Checkbox
                                      checked={field.value.includes(g.value)}
                                      onCheckedChange={(checked) => {
                                        if (checked === true) {
                                          field.onChange([...field.value, g.value]);
                                        } else {
                                          field.onChange(
                                            field.value.filter((v) => v !== g.value)
                                          );
                                        }
                                      }}
                                    />
                                  </FormControl>
                                  <FormLabel className="font-normal cursor-pointer">
                                    {g.label}
                                  </FormLabel>
                                </FormItem>
                              ))}
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </TabsContent>
              </div>
            </Tabs>

            <div className="flex items-center gap-3 px-6 pb-6 pt-2 border-t border-gray-200 dark:border-gray-700">
              <Button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                Guardar cambios
              </Button>
              <Link to={id ? `/usuarios/${id}` : "/usuarios"}>
                <button
                  type="button"
                  className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-gray-700 dark:text-gray-300 text-sm font-medium"
                >
                  Cancelar
                </button>
              </Link>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
}
