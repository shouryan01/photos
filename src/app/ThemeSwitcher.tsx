'use client';

import { useTheme } from 'next-themes';
import SwitcherItem from '@/components/switcher/SwitcherItem';
import { BiMoon, BiSun } from 'react-icons/bi';
import { useAppText } from '@/i18n/state/client';
import useIsHydrated from '@/utility/useIsHydrated';
import { SHOW_KEYBOARD_SHORTCUT_TOOLTIPS } from './config';

export default function ThemeSwitcher() {
  // `resolvedTheme` is only known on the client, so avoid hydration mismatches
  const isHydrated = useIsHydrated();
  const appText = useAppText();
  const { resolvedTheme, setTheme } = useTheme();

  const isDark = isHydrated && resolvedTheme === 'dark';

  return (
    <SwitcherItem
      icon={isDark ? <BiSun size={18} /> : <BiMoon size={16} />}
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      naked
      width="narrow"
      noPadding
      tooltip={{
        ...isHydrated && SHOW_KEYBOARD_SHORTCUT_TOOLTIPS && {
          content: isDark ? appText.theme.light : appText.theme.dark,
        },
      }}
    />
  );
}
