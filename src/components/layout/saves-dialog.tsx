import { createSignal, type JSX, type Setter } from "solid-js";
import ConfirmDialog from "~/components/ui/confirm-dialog";
import Dialog from "~/components/ui/dialog";
import { deleteAllSaves, deleteSavedTranslation } from "~/lib/local-store";
import "./saves-dialog.css";

interface SavesDialogProps {
    open: boolean;
    onOpenChange: Setter<boolean>;
    translatingTo: string;
    selectedFile: string;
    children?: JSX.Element;
}

type DeleteTarget = "current" | "all";

export default function SavesDialog(props: SavesDialogProps) {
    const [pendingDelete, setPendingDelete] = createSignal<DeleteTarget | null>(null);

    function handleConfirm() {
        const target = pendingDelete();
        const deletion =
            target === "all" ? deleteAllSaves() : deleteSavedTranslation(props.translatingTo, props.selectedFile);

        deletion
            .then(() => window.location.reload())
            .catch(() => {
                alert("Failed to delete saved translations. See browser console for details.");
            });
    }

    return (
        <>
            <Dialog class="saves-dialog" open={props.open} onOpenChange={props.onOpenChange}>
                <div class="saves-dialog-content">
                    <div class="row">
                        <button type="button" onClick={() => setPendingDelete("current")}>
                            Delete
                        </button>
                        {"  "}
                        <span>
                            saved translation of currently selected file (<strong>{props.selectedFile}</strong>).
                        </span>
                    </div>

                    <div class="row">
                        <button type="button" onClick={() => setPendingDelete("all")}>
                            Delete
                        </button>
                        {"  "}
                        <span>
                            <strong>all</strong> saved translations. Use with caution!
                        </span>
                    </div>

                    {props.children}
                </div>
            </Dialog>

            <ConfirmDialog
                open={pendingDelete() !== null}
                onOpenChange={(open) => {
                    if (!open) setPendingDelete(null);
                }}
                onConfirm={handleConfirm}
                confirmLabel="Delete"
            >
                {pendingDelete() === "all" ? (
                    <>
                        Delete <strong>all</strong> saved translations? This cannot be undone and the page will reload.
                    </>
                ) : (
                    <>
                        Delete the saved translation of <strong>{props.selectedFile}</strong>? This cannot be undone and
                        the page will reload.
                    </>
                )}
            </ConfirmDialog>
        </>
    );
}
