type Props = {
  setshow: (a: boolean) => void;
  setSelect: (x: boolean) => void;
};

export function SelectNotify({ setshow, setSelect }: Props) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm"></div>

      <div className="relative flex flex-col bg-blue-500 text-white px-6 py-3 rounded shadow-lg z-10">
        <p>Are you sure to make that person is found</p>
        <div>
          <button
            className="p-5 bg-accent"
            onClick={() => {
              setSelect(true);
              setshow(false);
            }}
          >
            Ok
          </button>
          <button
            onClick={() => {
              setSelect(false);
              setshow(false);
            }}
            className="p-5 bg-gray-600"
          >
            No
          </button>
        </div>
      </div>
    </div>
  );
}
