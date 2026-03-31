import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router";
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
import { altaGrupoSchema, type AltaGrupoFormValues } from "../schemas/grupoSchema";
import { useGruposStore } from "../stores/gruposStore";
import { useRolesStore } from "../../../roles/presentation/stores/rolesStore";
import { ROLES } from "../../domain/entities/Grupo";

export function AltaGrupo() {
  const navigate = useNavigate();
  const createGrupo = useGruposStore((s) => s.createGrupo);
  const roles = useRolesStore((s) => s.roles);
  const fetchRoles = useRolesStore((s) => s.fetchRoles);

  const form = useForm<AltaGrupoFormValues>({
    resolver: zodResolver(altaGrupoSchema),
    defaultValues: { nombre: "", roles: [] },
  });

  useEffect(() => {
    if (roles.length === 0) fetchRoles();
  }, [roles.length, fetchRoles]);

  const rolesOptions = roles.length > 0
    ? roles.map((r) => ({ value: r.nombre, label: r.nombre }))
    : ROLES;

  async function onSubmit(values: AltaGrupoFormValues) {
    const created = await createGrupo({
      nombre: values.nombre,
      roles: values.roles,
    });
    if (created) navigate(`/grupos/${created.id}`);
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
              Alta de grupo
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Crear un nuevo grupo del sistema
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Datos del grupo
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Completá los datos del grupo.
          </p>
        </div>
        <div className="p-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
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

              <FormField
                control={form.control}
                name="roles"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Roles</FormLabel>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                      El grupo puede tener ninguno o varios roles.
                    </p>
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

              <div className="flex items-center gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
                <Button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                >
                  Guardar grupo
                </Button>
                <Link to="/grupos">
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
    </div>
  );
}
