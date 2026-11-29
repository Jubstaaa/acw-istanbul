'use client'

const PATH = {
    next: 'M8.25 4.5l7.5 7.5-7.5 7.5',
    prev: 'M15.75 19.5L8.25 12l7.5-7.5',
}

export function ScrollNav({
    containerId,
    distance = 280,
}: {
    containerId: string
    distance?: number
}) {
    const scroll = (left: number) => () => {
        document
            .getElementById(containerId)
            ?.scrollBy({ behavior: 'smooth', left })
    }

    return (
        <div className="mt-6 flex items-center justify-center gap-4 2xl:hidden">
            {(['prev', 'next'] as const).map(direction => (
                <button
                    aria-label={
                        direction === 'prev' ? 'Geri kaydır' : 'İleri kaydır'
                    }
                    className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white text-gray-800 shadow-md transition-all hover:bg-gray-100"
                    key={direction}
                    onClick={scroll(
                        direction === 'prev' ? -distance : distance
                    )}
                    type="button">
                    <svg
                        className="h-5 w-5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24">
                        <path
                            d={PATH[direction]}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                </button>
            ))}
        </div>
    )
}
