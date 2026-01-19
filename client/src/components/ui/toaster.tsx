import { useToast } from "@/hooks/use-toast"
import {
  Toast,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
} from "@/components/ui/toast"

export function Toaster() {
  const { toasts } = useToast()

  return (
    <ToastProvider swipeDirection="down">
      {toasts.map(function ({ id, title, description, action, ...props }) {
        return (
          <Toast key={id} {...props}>
            <div className="flex flex-col items-center text-center gap-2">
              {title && <ToastTitle className="text-lg font-orbitron uppercase tracking-widest text-primary">{title}</ToastTitle>}
              {description && (
                <ToastDescription className="text-sm font-medium opacity-80">{description}</ToastDescription>
              )}
            </div>
            {action}
            <ToastClose className="text-primary/50 hover:text-primary transition-colors" />
          </Toast>
        )
      })}
      <ToastViewport />
    </ToastProvider>
  )
}
