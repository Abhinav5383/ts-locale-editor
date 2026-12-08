import type { JSX, Setter } from "solid-js";
import Dialog from "~/components/ui/dialog";
import "./styles.css";

interface ConfirmDialogProps {
    open: boolean;
    onOpenChange: Setter<boolean>;
    onConfirm: () => void;
    confirmLabel?: string;
    children: JSX.Element;
}

export default function ConfirmDialog(props: ConfirmDialogProps) {
    return (
        <Dialog class="confirm-dialog" open={props.open} onOpenChange={props.onOpenChange}>
            <div class="confirm-dialog-content">
                <span>{props.children}</span>

                <div class="actions-row">
                    <button type="button" onClick={() => props.onOpenChange(false)}>
                        Cancel
                    </button>
                    <button type="button" onClick={props.onConfirm} class="destructive">
                        {props.confirmLabel ?? "Confirm"}
                    </button>
                </div>
            </div>
        </Dialog>
    );
}
