// the stories are written in Chinese; without this they would get the English face
document.documentElement.lang = 'zh-Hant';

import './preview.css';

export default {
  parameters: { a11y: { test: 'error' }, options: { storySort: { method: 'alphabetical' } } },
};
