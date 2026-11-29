export function decodes(value: string) {
    try {
        decodeURIComponent(value)
        return true
    } catch {
        return false
    }
}

export function repairEscapes(pathname: string) {
    return pathname.replaceAll(/(?:%[0-9a-f]{2})+/gi, run => {
        try {
            decodeURIComponent(run)
            return run
        } catch {
            return run.replaceAll('%', '')
        }
    })
}
