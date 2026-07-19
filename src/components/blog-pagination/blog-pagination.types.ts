export interface BlogPaginationProps {
    hrefFor: (page: number) => string
    label: string
    page: number
    totalPages: number
}
