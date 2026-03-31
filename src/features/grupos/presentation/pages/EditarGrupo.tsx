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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../../../shared/components/ui/tabs";
import { editarGrupoSchema, type EditarGrupoFormValues } from "../schemas/grupoSchema";
import { useGruposStore } from "../stores/gruposStore";
import { useRolesStore } from "../../../roles/presentation/stores/rolesStore";
import { ROLES } from "../../domain/entities/Grupo";

export function EditarGrupo() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const grupos = useGruposStore((s) => s.grupos);
  const roles = useRolesStore((s) => s.roles);
  const fetchRoles = useRolesStore((s) => s.fetchRoles);
  const updateGrupo = useGruposStore((s) => s.updateGrupo);
  const grupo = id ? grupos.find((g) => g.id === Number(id)) ?? null : null;

  const form = useForm<EditarGrupoFormValues>({
    resolver: zodResolver(editarGrupoSchema),
    defaultValues: { nombre: "", roles: [] },
  });

  useEffect(() => {
    if (roles.length === 0) fetchRoles();
  }, [roles.length, fetchRoles]);

  useEffect(() => {
    if (grupo) {
      form.reset({ nombre: grupo.nombre, roles: grupo.roles ?? [] });
    }
  }, [grupo, form]);

  const rolesOptions = roles.length > 0
    ? roles.map((r) => ({ value: r.nombre, label: r.nombre }))
    : ROLES;

  async function onSubmit(values: EditarGrupoFormValues) {
    if (!id) return;
    const updated = await updateGrupo(Number(id), values);
    if (updated) navigate(`/grupos/${id}`);
  }

  if (id && !grupo) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              to="/grupos"
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400 transition-colors"
              aria-label="Volver a grupos"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
                Grupo no encontrado
              </h1>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                No se puede editar un grupo inexistente.
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <Link
            to="/grupos"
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
            to="/grupos"
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400 transition-colors"
            aria-label="Volver a grupos"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
              Editar grupo
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Modificar datos de {grupo?.nombre ?? "grupo"}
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
                </TabsList>
              </div>
              <div className="p-6">
                <TabsContent value="general" className="mt-0 space-y-6">
                  <div>
                    <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-3">
                      Datos del grupo
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                      Actualizá el nombre del grupo.
                    </p>
                    <FormField
                      control={form.control}
                      name="nombre"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Nombre</FormLabel>
                          <FormControl>
                            <Input placeholder="ej: Ventas" {...field} />
                          </FormControl>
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
                      Asigná ninguno o varios roles a este grupo.
                    </p>
                    <FormField
                      control={form.control}
                      name="roles"
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <div className="flex flex-wrap gap-4 rounded-md border border-gray-200 dark:border-gray-700 p-4 bg-gray-50/50 dark:bg-gray-800/50">
                              {rolesOptions.map((r) => (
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
              </div>
            </Tabs>

            <div className="flex items-center gap-3 px-6 pb-6 pt-2 border-t border-gray-200 dark:border-gray-700">
              <Button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                Guardar cambios
              </Button>
              <Link to={id ? `/grupos/${id}` : "/grupos"}>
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
