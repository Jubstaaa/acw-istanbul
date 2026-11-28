module.exports = {
    forbidden: [
        {
            from: {},
            name: 'no-circular',
            severity: 'error',
            to: { circular: true },
        },
        {
            comment:
                'A module nothing imports is dead code, unless a framework loads it by its file name.',
            from: {
                orphan: true,
                pathNot: [
                    '\\.d\\.ts$',
                    '\\.test\\.tsx?$',

                    '^src/app/.*/(page|layout|not-found|error|global-error|route|loading|template|default)\\.tsx?$',
                    '^src/app/(page|layout|not-found|error|global-error|robots|sitemap|manifest|opengraph-image|icon|apple-icon)\\.tsx?$',
                    '^src/app/.*/(opengraph-image|icon|apple-icon)\\.tsx?$',
                    '^src/(instrumentation|proxy|payload\\.config|payload-types)\\.ts$',
                    '^src/app/\\(payload\\)/',
                    '^src/migrations/',
                ],
            },
            name: 'no-orphans',
            severity: 'error',
            to: {},
        },
        {
            comment: 'Production code must not import a devDependency.',
            from: {
                path: '^src/',
                pathNot: ['\\.test\\.tsx?$', '^src/test/'],
            },
            name: 'not-to-dev-dep',
            severity: 'error',
            to: {
                dependencyTypes: ['npm-dev'],
                dependencyTypesNot: ['type-only'],
                pathNot: ['node_modules/@types/'],
            },
        },
        {
            from: {},
            name: 'not-to-unresolvable',
            severity: 'error',
            to: { couldNotResolve: true },
        },
    ],
    options: {
        doNotFollow: { path: ['node_modules'] },
        enhancedResolveOptions: {
            conditionNames: ['import', 'require', 'node', 'default', 'types'],
            exportsFields: ['exports'],
            extensions: [
                '.ts',
                '.tsx',
                '.js',
                '.mjs',
                '.cjs',
                '.json',
                '.d.ts',
            ],
            mainFields: ['module', 'main', 'types', 'typings'],
        },
        exclude: { path: ['^\\.next/', '^node_modules/'] },
        tsConfig: { fileName: 'tsconfig.json' },
        tsPreCompilationDeps: true,
    },
}
