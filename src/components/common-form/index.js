"use client";

import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Label } from "../ui/label";
import { Switch } from "../ui/switch";

export default function CommonForm({
  action,
  buttonText,
  formControls,
  isButtonDisabled,
  buttonType,
  formData,
  setFormData,
  handleFileChange,
}) {
  function updateField(name, value) {
    if (!setFormData) return;
    setFormData({ ...formData, [name]: value });
  }

  function renderField(control) {
    switch (control.type) {
      case "input":
        return (
          <div key={control.name} className="mb-5 w-full">
            <Label className="block mb-2 text-sm font-semibold text-gray-700">
              {control.label}
            </Label>
            <Input
              type={control.inputType || "text"}
              id={control.name}
              name={control.name}
              placeholder={control.placeholder}
              required={control.required}
              value={formData?.[control.name] ?? ""}
              onChange={(e) => updateField(control.name, e.target.value)}
            />
          </div>
        );

      case "textarea":
        return (
          <div key={control.name} className="mb-5 w-full">
            <Label className="block mb-2 text-sm font-semibold text-gray-700">
              {control.label}
            </Label>
            <Textarea
              name={control.name}
              placeholder={control.placeholder}
              required={control.required}
              value={formData?.[control.name] ?? ""}
              onChange={(e) => updateField(control.name, e.target.value)}
            />
          </div>
        );

      case "select":
        return (
          <div key={control.name} className="mb-5 w-full">
            <Label className="block mb-2 text-sm font-semibold text-gray-700">
              {control.label}
            </Label>
            <select
              className="w-full rounded-md border border-gray-300 p-2"
              value={formData?.[control.name] ?? ""}
              onChange={(e) => updateField(control.name, e.target.value)}
              required={control.required}
            >
              <option value="" disabled>
                {control.placeholder}
              </option>
              {control.options?.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        );

      case "switch":
        return (
          <div key={control.name} className="flex items-center justify-between mb-5">
            <Label className="text-sm font-medium">{control.label}</Label>
            <Switch
              checked={formData?.[control.name] ?? false}
              onCheckedChange={(value) => updateField(control.name, value)}
            />
          </div>
        );

      case "file":
        return (
          <div key={control.name} className="mb-5 w-full">
            <Label className="block mb-2 text-sm font-semibold text-gray-700">
              {control.label}
            </Label>

            <Input
              type="file"
              id={control.name}
              name={control.name}
              onChange={(e) => {
                const file = e.target.files?.[0] || null;
                updateField(control.name, file);
                handleFileChange && handleFileChange(control.name, file);
              }}
            />

            {formData?.[control.name] && (
              <div className="mt-3 flex items-center justify-between bg-zinc-100 px-3 py-2 rounded-md border">
                <span className="text-sm text-zinc-700 truncate">
                  {formData[control.name].name}
                </span>
                <button
                  type="button"
                  className="text-red-600 text-sm hover:underline"
                  onClick={() => {
                    updateField(control.name, null);
                    handleFileChange && handleFileChange(control.name, null);
                    const input = document.getElementById(control.name);
                    if (input) input.value = "";
                  }}
                >
                  Remove
                </button>
              </div>
            )}
          </div>
        );

      default:
        return null;
    }
  }

  return (
    <form action={action} className="w-full space-y-4">
      {formControls?.map((control) => renderField(control))}

      <Button
        disabled={isButtonDisabled}
        type={buttonType || "submit"}
        className="w-full py-3 text-lg font-semibold"
      >
        {buttonText || "Submit"}
      </Button>
    </form>
  );
}
