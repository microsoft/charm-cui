/** @arg {import('plop').NodePlopAPI} plop */

const CUI_PATHS = {
  components: `src/components`,
};

export default function (plop) {
  plop.setHelper('dashToTitle', text => {
    const titleCase = plop.getHelper('titleCase');
    return titleCase(text.replace(/-/g, ' '));
  });

  plop.setGenerator('Generate component', {
    description: 'generate a new component',
    prompts: [
      {
        type: 'input',
        name: 'name',
        message: 'Please enter your component name in kebab-case (e.g. button-group)',
        default: '',
      },
    ],
    actions: function (data) {
      const basename = data?.name;
      if (
        // Must only contain alphanumeric characters and dashes
        !/[a-z0-9-]+/.test(basename) ||
        // Must start with a letter
        !/^[a-z]/.test(basename) ||
        // Must not end in a dash
        basename.endsWith('-')
      ) {
        console.log(
          'The name must only contain alphanumeric characters and dashes, start with a letter, and not end in a dash. Please try again.'
        );
        return [];
      }

      const cuiPackage = `${CUI_PATHS.components}/{{kebabCase name}}`;

      return [
        /* cui package */

        {
          type: 'add',
          skipIfExists: true,
          path: `${cuiPackage}/{{kebabCase name}}.ts`,
          templateFile: 'plop-templates/component.ts.hbs',
        },
        {
          type: 'add',
          skipIfExists: true,
          path: `${cuiPackage}/{{kebabCase name}}.styles.ts`,
          templateFile: 'plop-templates/component.styles.ts.hbs',
        },
        {
          type: 'add',
          skipIfExists: true,
          path: `${cuiPackage}/{{kebabCase name}}.test.ts`,
          templateFile: 'plop-templates/component.test.ts.hbs',
        },
        {
          type: 'add',
          skipIfExists: true,
          path: `${cuiPackage}/{{kebabCase name}}.test-harness.ts`,
          templateFile: 'plop-templates/component.test-harness.ts.hbs',
        },
        {
          type: 'add',
          skipIfExists: true,
          path: `${cuiPackage}/{{kebabCase name}}.html.stories.ts`,
          templateFile: 'plop-templates/component.html.stories.ts.hbs',
        },
        {
          type: 'add',
          skipIfExists: true,
          path: `${cuiPackage}/{{kebabCase name}}.mdx`,
          templateFile: 'plop-templates/component.docs.hbs',
        },
        {
          type: 'add',
          skipIfExists: true,
          path: `${cuiPackage}/index.ts`,
          templateFile: 'plop-templates/component.scope.ts.hbs',
        },
        {
          type: 'append',
          path: `${CUI_PATHS.components}/index.ts`,
          separator: '',
          template: `export * from './{{kebabCase name}}/{{kebabCase name}}.js';`,
        },
      ];
    },
  });

  plop.setGenerator('Generate MDX documentation', {
    description: 'generate mdx documentation for a component',
    prompts: [
      {
        type: 'input',
        name: 'name',
        message:
          'Please enter the component name for which you wish to generate MDX documentation. Use kebab-case when necessary.',
        default: '',
      },
    ],
    actions: function (data) {
      const basename = data?.name;
      if (
        // Must only contain alphanumeric characters and dashes
        !/[a-z0-9-]+/.test(basename) ||
        // Must start with a letter
        !/^[a-z]/.test(basename) ||
        // Must not end in a dash
        basename.endsWith('-')
      ) {
        console.log(
          'The name must only contain alphanumeric characters and dashes, start with a letter, and not end in a dash. Please try again.'
        );
        return [];
      }

      const cuiPackage = `${CUI_PATHS.components}/{{kebabCase name}}`;

      return [
        {
          type: 'add',
          skipIfExists: true,
          path: `${cuiPackage}/{{kebabCase name}}.mdx`,
          templateFile: 'plop-templates/component.docs.hbs',
        },
      ];
    },
  });
}
