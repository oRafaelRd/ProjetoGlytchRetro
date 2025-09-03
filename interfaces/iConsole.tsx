export interface IConsole {
  id: number;
  name: string;
  manufacturer: string;
  releaseYear: string;
  generation: string;
}

// Tipo para as props do componente Console
export type ConsoleProps = {
  name: string;
  manufacturer: string;
  releaseYear: string;
  generation: string;
};

// Tipo para as props do modal Console
export type ConsoleModalProps = {
  visible: boolean;
  onAdd: (name: string, manufacturer: string, releaseYear: string, generation: string) => void;
  onCancel: () => void;
};