export default function BookCardSkeleton(){

    return(
        <>
            <div className="flex w-[256px] animate-pulse flex-col items-center border-2 border-secondary rounded-[10px] px-3 py-3 dark:border-daccent/70">

            <div className="h-[300px] w-full rounded-[3px] bg-secondary dark:bg-daccent/50"/>

            <div className="mt-3 flex w-full flex-col items-center gap-3">
                <div className="h-3 w-full rounded bg-secondary dark:bg-daccent/50"/>
                <div className="mt-2 mb-2 h-8 w-32 rounded-lg bg-secondary dark:bg-daccent/50"/>
            </div>

            </div>
        </>
    )
}