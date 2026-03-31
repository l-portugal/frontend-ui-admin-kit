import { Link } from "react-router";
import { ArrowLeft, Sun, Moon } from "lucide-react";
import { useTheme } from "../../../../app/context/ThemeContext";
import { RadioGroup, RadioGroupItem } from "../../../../shared/components/ui/radio-group";
import { Label } from "../../../../shared/components/ui/label";

export function Apariencia() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link
          to="/configuracion"
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400 transition-colors"
          aria-label="Volver a configuración"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
            Apariencia
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Tema de la interfaz
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                {theme === "light" ? (
                  <Sun className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                ) : (
                  <Moon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                )}
              </div>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                Tema
              </h2>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg border-gray-200 dark:border-gray-700 p-6">
            <Label className="text-sm font-medium text-gray-900 dark:text-white mb-3 block">
              Tema
            </Label>
            <RadioGroup
              value={theme}
              onValueChange={(value) => setTheme(value as "light" | "dark" | "system")}
              className="flex flex-wrap gap-4"
            >
              <div className="flex items-center gap-2">
                <RadioGroupItem value="light" id="theme-light" />
                <Label htmlFor="theme-light" className="font-normal cursor-pointer text-gray-700 dark:text-gray-300">
                  Claro
                </Label>
              </div>
              <div className="flex items-center gap-2">
                <RadioGroupItem value="dark" id="theme-dark" />
                <Label htmlFor="theme-dark" className="font-normal cursor-pointer text-gray-700 dark:text-gray-300">
                  Oscuro
                </Label>
              </div>
              <div className="flex items-center gap-2">
                <RadioGroupItem value="system" id="theme-system" />
                <Label htmlFor="theme-system" className="font-normal cursor-pointer text-gray-700 dark:text-gray-300">
                  Automático (según preferencia del sistema)
                </Label>
              </div>
            </RadioGroup>
          </div>
        </div>
      </div>
    </div>
  );
}
