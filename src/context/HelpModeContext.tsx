import { createContext, useContext, useState, type ReactNode } from 'react';

interface HelpModeContextValue {
  readonly helpMode: boolean;
  readonly toggleHelpMode: () => void;
}

const HelpModeContext = createContext<HelpModeContextValue>({
  helpMode: false,
  toggleHelpMode: () => undefined,
});

export const HelpModeProvider = ({ children }: { children: ReactNode }) => {
  const [helpMode, setHelpMode] = useState(false);
  return (
    <HelpModeContext.Provider value={{ helpMode, toggleHelpMode: () => setHelpMode((v) => !v) }}>
      {children}
    </HelpModeContext.Provider>
  );
};

/** Returns current help mode state and toggle. */
export const useHelpMode = () => useContext(HelpModeContext);
