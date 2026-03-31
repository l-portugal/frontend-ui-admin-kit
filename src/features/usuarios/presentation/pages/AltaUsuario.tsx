import React, { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft } from "lucide-react";
import { Stepper } from "../../../../shared/components/Stepper";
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
import { altaUsuarioSchema, type AltaUsuarioFormValues } from "../schemas/usuarioSchema";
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

const STEPS = [
  { label: "General" },
  { label: "Roles" },
  { label: "Grupos" },
];

export function AltaUsuario() {
  const [currentStep, setCurrentStep] = useState(1);
  const navigate = useNavigate();
  const createUsuario = useUsuariosStore((s) => s.createUsuario);

  const form = useForm<AltaUsuarioFormValues>({
    resolver: zodResolver(altaUsuarioSchema),
    defaultValues: {
      usuario: "",
      nombre: "",
      apellido: "",
      email: "",
      password: "",
      confirmarPassword: "",
      roles: [],
      grupos: [],
      estado: "Activo",
      enviarEmailBienvenida: true,
    },
  });

  async function onSubmit(values: AltaUsuarioFormValues) {
    const created = await createUsuario({
      usuario: values.usuario,
      nombre: values.nombre,
      apellido: values.apellido,
      email: values.email,
      password: values.password,
      rol: values.roles[0] ?? "Operador",
      estado: values.estado,
      roles: values.roles,
      grupos: values.grupos,
    });
    if (created) navigate(`/usuarios/${created.id}`);
  }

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
              Alta de usuario
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Crear una nueva cuenta de usuario del sistema
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <Stepper steps={STEPS} currentStep={currentStep} />
        </div>
        <div className="p-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              {currentStep === 1 && (
                <>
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
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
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
                  </div>
                  <div className="grid gap-6 sm:grid-cols-2">
                    <FormField
                      control={form.control}
                      name="password"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Contraseña</FormLabel>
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
                  <FormField
                    control={form.control}
                    name="estado"
                    render={({ field }) => (
                      <FormItem className="max-w-xs">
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
                  <FormField
                    control={form.control}
                    name="enviarEmailBienvenida"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-center gap-2 space-y-0">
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
                          Enviar email de bienvenida con instrucciones de acceso
                        </FormLabel>
                      </FormItem>
                    )}
                  />
                </>
              )}

              {currentStep === 2 && (
                <div>
                  <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-1">
                    Roles
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                    El usuario puede tener ninguno o varios roles.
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
              )}

              {currentStep === 3 && (
                <div>
                  <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-1">
                    Grupos
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                    Podés asociar al usuario a grupos ahora o hacerlo más tarde.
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
              )}

              <div className="flex items-center gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
                {currentStep === 1 && (
                  <>
                    <Button
                      type="button"
                      onClick={() => setCurrentStep(2)}
                      className="bg-blue-600 hover:bg-blue-700 text-white"
                    >
                      Siguiente
                    </Button>
                    <Link to="/usuarios">
                      <button
                        type="button"
                        className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-gray-700 dark:text-gray-300 text-sm font-medium"
                      >
                        Cancelar
                      </button>
                    </Link>
                  </>
                )}
                {currentStep === 2 && (
                  <>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setCurrentStep(1)}
                    >
                      Atrás
                    </Button>
                    <Button
                      type="button"
                      onClick={() => setCurrentStep(3)}
                      className="bg-blue-600 hover:bg-blue-700 text-white"
                    >
                      Siguiente
                    </Button>
                  </>
                )}
                {currentStep === 3 && (
                  <>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setCurrentStep(2)}
                    >
                      Atrás
                    </Button>
                    <Button
                      type="submit"
                      className="bg-blue-600 hover:bg-blue-700 text-white"
                    >
                      Guardar usuario
                    </Button>
                  </>
                )}
              </div>
            </form>
          </Form>
        </div>
      </div>
    </div>
  );
}
