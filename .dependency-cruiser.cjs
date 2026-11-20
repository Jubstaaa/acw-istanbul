/** @type {import('dependency-cruiser').IConfiguration} */
module.exports = {
    forbidden: [
        {
            name: 'no-circular',
            severity: 'error',
            from: {},
            to: { circular: true },
        },
        {
            name: 'no-orphans',
            comment:
                'A module nothing imports is dead code, unless a framework loads it by its file name.',
            severity: 'error',
            from: {
                orphan: true,
                pathNot: [
                    '\\.d\\.ts$',
                    '\\.test\\.tsx?$',
                    // Next.js route and metadata special files, loaded by name.
                    '^src/app/.*/(page|layout|not-found|error|global-error|route|loading|template|default)\\.tsx?$',
                    '^src/app/(page|layout|not-found|error|global-error|robots|sitemap|manifest|opengraph-image|icon|apple-icon)\\.tsx?$',
                    '^src/app/.*/(opengraph-image|icon|apple-icon)\\.tsx?$',
                    '^src/(instrumentation|proxy|payload\\.config|payload-types)\\.ts$',
                    '^src/app/\\(payload\\)/',
                    '^src/migrations/',
                ],
            },
            to: {},
        },
        {
            name: 'not-to-dev-dep',
            comment: 'Production code must not import a devDependency.',
            severity: 'error',
            from: {
                path: '^src/',
                pathNot: ['\\.test\\.tsx?$', '^src/test/'],
            },
            to: {
                dependencyTypes: ['npm-dev'],
                dependencyTypesNot: ['type-only'],
                pathNot: ['node_modules/@types/'],
            },
        },
        {
            name: 'not-to-unresolvable',
            severity: 'error',
            from: {},
            to: { couldNotResolve: true },
        },
    ],
    options: {
        doNotFollow: { path: ['node_modules'] },
        exclude: { path: ['^\\.next/', '^node_modules/'] },
        tsPreCompilationDeps: true,
        tsConfig: { fileName: 'tsconfig.json' },
        enhancedResolveOptions: {
            exportsFields: ['exports'],
            conditionNames: ['import', 'require', 'node', 'default', 'types'],
            mainFields: ['module', 'main', 'types', 'typings'],
            extensions: [
                '.ts',
                '.tsx',
                '.js',
                '.mjs',
                '.cjs',
                '.json',
                '.d.ts',
            ],
        },
    },
}
