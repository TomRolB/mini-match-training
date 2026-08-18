interface ErrorMessageProps {
  message: string;
  onRetry: () => void;
}

export function ErrorMessage({ message, onRetry }: ErrorMessageProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] gap-4 text-center px-4">
      <div className="text-5xl">😢</div>
      <h2 className="text-xl font-bold text-gray-800">
        Lo sentimos, no pudimos cargar las películas
      </h2>
      <p className="text-gray-500">{message}</p>
      <button
        onClick={onRetry}
        className="mt-2 px-6 py-2.5 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-xl transition-colors cursor-pointer"
      >
        Intentar de nuevo
      </button>
    </div>
  );
}
