import { createSignal, Show } from "solid-js";
import XIcon from "~/components/icons/x";
import SavesDialog from "~/components/layout/saves-dialog";
import "./saved-edits-toast.css";

interface SavedEditsToastProps {
    visible: boolean;
    translatingTo: string;
    selectedFile: string;
    onDismiss: () => void;
}

export default function SavedEditsToast(props: SavedEditsToastProps) {
    const [dialogOpen, setDialogOpen] = createSignal(false);

    return (
        <>
            <Show when={props.visible}>
                <div class="toast" role="status">
                    <div class="toast-body">
                        <span>Loaded changes from previous session</span>
                        <button type="button" class="toast-action" onClick={() => setDialogOpen(true)}>
                            Manage saves
                        </button>
                    </div>
                    <button type="button" class="toast-close" aria-label="Dismiss" onClick={props.onDismiss}>
                        <XIcon />
                    </button>
                </div>
            </Show>

            <SavesDialog
                open={dialogOpen()}
                onOpenChange={setDialogOpen}
                translatingTo={props.translatingTo}
                selectedFile={props.selectedFile}
            />
        </>
    );
}
