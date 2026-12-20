import difficulty from '@/assets/screens/difficulty.png';
import game2d from '@/assets/screens/game-2d.png';
import game3d from '@/assets/screens/game-3d.png';
import history from '@/assets/screens/history.png';
import home from '@/assets/screens/home.png';
import language from '@/assets/screens/language.png';
import settings from '@/assets/screens/settings.png';
import statistics from '@/assets/screens/statistics.png';
import twoPlayers3d from '@/assets/screens/two-players-3d.png';
import twoPlayers from '@/assets/screens/two-players.png';
import victory from '@/assets/screens/victory.png';

export const screens = {
  home,
  difficulty,
  game2d,
  game3d,
  twoPlayers,
  twoPlayers3d,
  victory,
  statistics,
  history,
  settings,
  language,
};

export type ScreenId = keyof typeof screens;
