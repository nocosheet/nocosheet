import { createFileRoute, redirect } from "@tanstack/react-router";

import { EditColumnSheet } from "@/components/workspace/tables/edit-column-sheet";
import { requireOnline } from "@/lib/require-online";

export const Route = createFileRoute(
  "/workspaces/$workspace/_core/tables/$table/views/$view/_viewer/column",
)({
  validateSearch: (search: Record<string, unknown>): { column: number } => {
    const column = Number(search.column);
    return { column: Number.isInteger(column) && column > 0 ? column : 0 };
  },
  pendingComponent: () => null,
  beforeLoad: ({ context, location, params, search }) => {
    if (!context.workspace.isAdmin || !search.column)
      throw redirect({
        to: "/workspaces/$workspace/tables/$table/views/$view",
        params,
        search: ({ column: _column, ...rest }) => rest,
        replace: true,
      });
    requireOnline(location);
  },
  component: EditColumnPage,
});

function EditColumnPage() {
  const { workspace, table, view } = Route.useParams();
  const { column } = Route.useSearch();
  const navigate = Route.useNavigate();

  return (
    <EditColumnSheet
      key={column}
      workspace={workspace}
      tableId={Number(table)}
      columnId={column}
      onClose={() =>
        navigate({
          to: "/workspaces/$workspace/tables/$table/views/$view",
          params: { workspace, table, view },
          search: ({ column: _column, ...rest }) => rest,
        })
      }
    />
  );
}
