import * as AlertDialog from '@radix-ui/react-alert-dialog';
import { motion, AnimatePresence } from 'framer-motion';
import { backdropVariants, modalVariants } from '../../utils/motionVariants.js';

export const ConfirmDialog = ({ open, onOpenChange, title, description, onConfirm, confirmLabel = 'Confirm', isDanger = false }) => (
  <AlertDialog.Root open={open} onOpenChange={onOpenChange}>
    <AlertDialog.Portal>
      <AnimatePresence>
        {open && (
          <>
            <AlertDialog.Overlay asChild>
              <motion.div
                variants={backdropVariants}
                initial="initial" animate="animate" exit="exit"
                className="fixed inset-0 bg-black/40 z-[400]"
              />
            </AlertDialog.Overlay>
            <AlertDialog.Content asChild>
              <motion.div
                variants={modalVariants}
                initial="initial" animate="animate" exit="exit"
                className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                           z-[401] neu-card p-4 sm:p-6 w-[calc(100%-24px)] sm:w-full max-w-sm"
              >
                <AlertDialog.Title className="text-base font-bold text-primary-800 mb-2">
                  {title}
                </AlertDialog.Title>
                <AlertDialog.Description className="text-sm text-gray-500 mb-5">
                  {description}
                </AlertDialog.Description>
                <div className="flex gap-3 justify-end">
                  <AlertDialog.Cancel asChild>
                    <button className="px-4 py-2 neu-btn text-sm font-medium text-gray-600 shadow-neu-sm">
                      Cancel
                    </button>
                  </AlertDialog.Cancel>
                  <AlertDialog.Action asChild>
                    <button
                      onClick={onConfirm}
                      className={`px-4 py-2 rounded-neu-btn text-sm font-semibold text-white shadow-neu
                        ${isDanger ? 'bg-danger hover:opacity-90' : 'bg-primary-800 hover:bg-primary-900'}
                        transition-colors duration-200`}
                    >
                      {confirmLabel}
                    </button>
                  </AlertDialog.Action>
                </div>
              </motion.div>
            </AlertDialog.Content>
          </>
        )}
      </AnimatePresence>
    </AlertDialog.Portal>
  </AlertDialog.Root>
);
