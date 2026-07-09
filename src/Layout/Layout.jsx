import Builder from "@/components/Builder"
import Review from "@/components/Review"

export default function Layout() {
    return (
        <div className="flex flex-col lg:flex-row gap-6 mx-auto justify-center md:px-5 lg:px-0 py-5">
            <Builder></Builder>
            <div>
                <Review></Review>

            </div>
        </div>
    )
}
