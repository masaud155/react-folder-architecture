import type { PropsWithChildren } from 'react';

import { Button } from '@/shared/ui/Button';

import './Modal.css';

type ModalProps = PropsWithChildren<{
  isOpen: boolean;
  title: string;
  onClose: () => void;
}>;

export function Modal({ children, isOpen, onClose, title }: ModalProps) {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="modal-backdrop" role="presentation">
      <section className="modal" role="dialog" aria-modal="true" aria-label={title}>
        <header className="modal-header">
          <h2>{title}</h2>
          <Button variant="secondary" onClick={onClose}>
            Close
          </Button>
        </header>
        <div>{children}</div>
      </section>
    </div>
  );
}
