'use client'

import { toast } from 'sonner'
import { useApp } from '@/components/app/app-provider'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'

export function ConfirmBlockDialog({
  open,
  onOpenChange,
  username,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  username: string
}) {
  const { blockUser } = useApp()

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="text-lg font-bold tracking-tight">
            Block {username}?
          </AlertDialogTitle>
          <AlertDialogDescription className="leading-relaxed">
            You will no longer see posts or comments from {username} in your feed. They are not told
            that you blocked them, and you can unblock them at any time from Settings.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel className="h-10 rounded-full px-4 font-semibold">Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={() => {
              blockUser(username)
              onOpenChange(false)
              toast.success(`${username} is blocked`, {
                description: 'Their posts and comments are hidden from your feed.',
              })
            }}
            className="h-10 rounded-full bg-destructive px-5 font-semibold text-white hover:bg-destructive/90"
          >
            Block {username}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
