import AsyncStorage from "@react-native-async-storage/async-storage";

export type DriverDocumentId =
  | "drivers-license"
  | "vehicle-registration"
  | "insurance-certificate"
  | "road-worthiness";

export type DriverDocumentStatus = "pending" | "verified" | "rejected";

export interface DriverDocument {
  id: DriverDocumentId;
  title: string;
  status: DriverDocumentStatus | "not-uploaded";
  fileUris: string[];
  reviewMessage?: string;
}

export const DRIVER_DOCUMENT_DEFINITIONS: Pick<
  DriverDocument,
  "id" | "title"
>[] = [
  { id: "drivers-license", title: "Driver's License" },
  { id: "vehicle-registration", title: "Vehicle Registration" },
  { id: "insurance-certificate", title: "Insurance Certificate" },
  { id: "road-worthiness", title: "Road Worthiness" },
];

const STORAGE_KEY = "driverVerificationDocuments";

export function getEmptyDriverDocuments(): DriverDocument[] {
  return DRIVER_DOCUMENT_DEFINITIONS.map((document) => ({
    ...document,
    status: "not-uploaded",
    fileUris: [],
  }));
}

function isDriverDocument(value: unknown): value is DriverDocument {
  if (typeof value !== "object" || value === null) return false;
  const document = value as Record<string, unknown>;

  return (
    DRIVER_DOCUMENT_DEFINITIONS.some((item) => item.id === document.id) &&
    typeof document.title === "string" &&
    (document.status === "pending" ||
      document.status === "verified" ||
      document.status === "rejected" ||
      document.status === "not-uploaded") &&
    Array.isArray(document.fileUris) &&
    document.fileUris.every((uri) => typeof uri === "string") &&
    (document.reviewMessage === undefined ||
      typeof document.reviewMessage === "string")
  );
}

export async function getDriverDocuments(): Promise<DriverDocument[]> {
  const savedDocuments = await AsyncStorage.getItem(STORAGE_KEY);
  if (!savedDocuments) return getEmptyDriverDocuments();

  const parsedDocuments: unknown = JSON.parse(savedDocuments);
  if (
    !Array.isArray(parsedDocuments) ||
    !parsedDocuments.every(isDriverDocument)
  ) {
    throw new Error("Saved driver documents are invalid.");
  }

  return DRIVER_DOCUMENT_DEFINITIONS.map(
    (definition) =>
      parsedDocuments.find((document) => document.id === definition.id) ?? {
        ...definition,
        status: "not-uploaded" as const,
        fileUris: [],
      },
  );
}

export async function saveDriverDocuments(documents: DriverDocument[]) {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(documents));
}

export async function saveDriverDocumentUpload(
  documentId: DriverDocumentId,
  fileUris: string[],
) {
  const currentDocuments = await getDriverDocuments();
  const updatedDocuments = currentDocuments.map((document) =>
    document.id === documentId
      ? {
          ...document,
          status: "pending" as const,
          fileUris,
          reviewMessage: undefined,
        }
      : document,
  );
  await saveDriverDocuments(updatedDocuments);
  return updatedDocuments;
}
