import { useHelpMode } from '@/context/HelpModeContext';

/** Small toggle button that activates/deactivates help mode globally. */
export const HelpModeToggle = () => {
  const { helpMode, toggleHelpMode } = useHelpMode();

  return (
    <button
      onClick={toggleHelpMode}
      aria-pressed={helpMode}
      title={helpMode ? 'Disable guide mode' : 'Enable guide mode'}
      className={[
        'flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border transition-all',
        helpMode
          ? 'bg-blue-500 text-white border-blue-500 shadow-md shadow-blue-200'
          : 'bg-white text-gray-500 border-gray-300 hover:border-blue-400 hover:text-blue-500',
      ].join(' ')}
    >
      <span className="text-sm">{helpMode ? '📖' : '❓'}</span>
      {helpMode ? 'Guide ON' : 'Guide'}
    </button>
  );
};
