import { basename } from 'node:path';

const meta = {
  type: 'layout',
  docs: {
    description: 'ensure that filenames match a convention',
  },
  messages: {
    noMatch: 'Filename `{{name}}` does not match {{value}}',
  },
  fixable: false,
  schema: false,
};

function create(context) {
  return {
    Program(node) {
      const filename = basename(context.filename);
      const [regex] = context.options;

      if (!regex.test(filename)) {
        context.report({
          node,
          messageId: 'noMatch',
          data: {
            name: filename,
            value: String(regex),
          },
        });
      }
    },
  };
}

export default {
  rules: {
    match: {
      meta,
      create,
    }
  },
};
