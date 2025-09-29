# Rspack Preprocessor Demo

This project demonstrates the need for a Cypress rspack preprocessor equivalent to the @cypress/webpack-preprocessor.

## The Problem

Currently, Cypress tests written in TypeScript and using Cucumber feature files require preprocessing before they can be executed. The @cypress/webpack-preprocessor is used to handle this preprocessing, but as projects migrate from webpack to rspack, there's a need for an equivalent rspack preprocessor.

## Current Setup

In this demo, we're using:

1. **@cypress/webpack-preprocessor** - To compile TypeScript test files
2. **@badeball/cypress-cucumber-preprocessor** - For Cucumber BDD-style tests
3. **webpack** - As the bundler for the preprocessor

## Why We Need an Rspack Preprocessor

1. **Consistency**: Projects using rspack for their main build should use rspack for test preprocessing too
2. **Performance**: Rspack is faster than webpack, which would speed up test execution
3. **Compatibility**: As projects migrate from webpack to rspack, all tooling should be updated
4. **Maintenance**: Maintaining two different bundler configurations (webpack for tests, rspack for app) is inefficient

## Example Use Case

In this demo, we have:

- A simple React counter component built with rspack
- Cypress tests using Cucumber feature files
- Step definitions written in TypeScript

The key issue is that we need to compile:
1. TypeScript step definition files
2. Cucumber feature files

Without a preprocessor, Cypress cannot execute these tests because it doesn't understand TypeScript or how to parse feature files.

## Current Workaround

Currently, we're using @cypress/webpack-preprocessor as shown in `cypress.config.ts`:

```typescript
on(
  'file:preprocessor',
  webpackPreprocessor({
    webpackOptions: {
      resolve: {
        extensions: ['.ts', '.tsx', '.js', '.jsx'],
        alias: {
          '@': path.resolve(__dirname, 'src'),
        },
      },
      module: {
        rules: [
          {
            test: /\.tsx?$/,
            use: 'ts-loader',
            exclude: /node_modules/,
          },
          {
            test: /\.feature$/,
            use: [
              {
                loader: '@badeball/cypress-cucumber-preprocessor/webpack',
                options: config,
              },
            ],
          },
        ],
      },
    },
  })
);
```

## Proposed Solution

We need a `@cypress/rspack-preprocessor` that would work similarly to the webpack preprocessor but use rspack instead. The configuration would look something like:

```typescript
on(
  'file:preprocessor',
  rspackPreprocessor({
    rspackOptions: {
      resolve: {
        extensions: ['.ts', '.tsx', '.js', '.jsx'],
      },
      module: {
        rules: [
          {
            test: /\.tsx?$/,
            use: 'builtin:swc-loader',
            options: {
              sourceMap: true,
              jsc: {
                parser: {
                  syntax: 'typescript',
                },
              },
            },
            exclude: /node_modules/,
          },
          {
            test: /\.feature$/,
            use: [
              {
                loader: '@badeball/cypress-cucumber-preprocessor/rspack',
                options: config,
              },
            ],
          },
        ],
      },
    },
  })
);
```

## Benefits

1. **Performance**: Faster test execution with rspack
2. **Consistency**: Same bundler for both application and tests
3. **Maintenance**: Single configuration approach
4. **Future-proof**: Aligned with the industry move toward faster build tools

## Real-World Impact

In our actual project, we have dozens of feature files and TypeScript step definitions that need to be compiled before tests can run. The webpack preprocessor works, but as we've migrated our main application build to rspack, we're left with this one webpack dependency that:

1. Slows down our test execution
2. Requires maintaining a separate webpack configuration
3. Creates inconsistency in our toolchain

A dedicated rspack preprocessor would solve these issues and complete our migration to rspack.