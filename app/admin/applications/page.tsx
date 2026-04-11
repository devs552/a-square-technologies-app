import { Suspense } from "react"
import { ApplicationsContent } from "./client"

export default function AdminApplicationsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen bg-background">
          <div className="flex-1 ml-64 p-8">
            <div className="max-w-7xl mx-auto">
              <div className="space-y-4">
                <div className="h-10 bg-muted animate-pulse rounded" />
                <div className="h-64 bg-muted animate-pulse rounded" />
              </div>
            </div>
          </div>
        </div>
      }
    >
      <ApplicationsContent />
    </Suspense>
  )
}