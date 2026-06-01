import { createFileRoute } from "@tanstack/react-router";
import { PropertyForm } from "./admin.properties.new";

export const Route = createFileRoute("/admin/properties/$id/edit")({
  component: EditProperty,
});

function EditProperty() {
  const { id } = Route.useParams();
  return <PropertyForm mode="edit" id={id} />;
}
