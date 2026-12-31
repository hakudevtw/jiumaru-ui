export const REPO_URL = 'https://github.com/hakudevtw/jiumaru-ui';
export const SPONSOR_URL = 'https://ko-fi.com/hakudevtw';

/** The request form, filled in with what was searched for. */
export const iconRequestUrl = (name = '') =>
  `${REPO_URL}/issues/new?${new URLSearchParams({
    template: 'request.yml',
    kind: 'Icon',
    ...(name && { name, title: `Request: ${name}` }),
  })}`;
