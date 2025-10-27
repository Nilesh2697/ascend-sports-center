"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AlertCircle, BookOpen, Shield, Zap } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

export function AdminHelpGuide() {
  return (
    <div className="space-y-6">
      <Alert>
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>
          This admin panel provides comprehensive management tools for Ascend Sports Center. Your role determines which
          features you can access.
        </AlertDescription>
      </Alert>

      <Tabs defaultValue="getting-started" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="getting-started">Getting Started</TabsTrigger>
          <TabsTrigger value="bookings">Bookings</TabsTrigger>
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="permissions">Permissions</TabsTrigger>
        </TabsList>

        <TabsContent value="getting-started" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-5 h-5" />
                Quick Start Guide
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2">1. Dashboard Overview</h4>
                <p className="text-sm text-muted-foreground">
                  The main dashboard shows key metrics including total bookings, active tournaments, revenue, and
                  updates posted. Use this to get a quick overview of your sports center's performance.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">2. Navigation</h4>
                <p className="text-sm text-muted-foreground">
                  Use the sidebar menu to navigate between different sections. On mobile devices, click the menu icon to
                  open the navigation drawer.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">3. Search and Filter</h4>
                <p className="text-sm text-muted-foreground">
                  Most sections include search and filter options to help you find specific information quickly. Use
                  these to narrow down results.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="bookings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="w-5 h-5" />
                Managing Bookings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2">Viewing Bookings</h4>
                <p className="text-sm text-muted-foreground">
                  All turf bookings are displayed in a table format. You can see the user name, email, booking date,
                  time slot, price, and status at a glance.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Filtering Bookings</h4>
                <p className="text-sm text-muted-foreground">
                  Use the search bar to find bookings by user name, email, or phone number. Use the status dropdown to
                  filter by confirmed, cancelled, or pending bookings.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Viewing Details</h4>
                <p className="text-sm text-muted-foreground">
                  Click the eye icon to view complete booking details including user information, booking specifics, and
                  payment information.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Cancelling Bookings</h4>
                <p className="text-sm text-muted-foreground">
                  From the booking details modal, you can cancel confirmed bookings. This will update the booking status
                  to "cancelled".
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Exporting Data</h4>
                <p className="text-sm text-muted-foreground">
                  Click the "Export" button to download booking data as a CSV file for further analysis or
                  record-keeping.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="users" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="w-5 h-5" />
                Managing Users
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2">User Directory</h4>
                <p className="text-sm text-muted-foreground">
                  View all users who have made bookings. The directory shows their name, email, phone number, and when
                  they joined.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Searching Users</h4>
                <p className="text-sm text-muted-foreground">
                  Use the search bar to find users by name, email, or phone number. Results update in real-time as you
                  type.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">User Details</h4>
                <p className="text-sm text-muted-foreground">
                  Click the eye icon to view complete user information including personal details and membership date.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Deleting Users</h4>
                <p className="text-sm text-muted-foreground">
                  You can delete user accounts. Note: This will also delete all associated bookings. Use with caution.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="permissions" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5" />
                Role-Based Access Control
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2">Super Admin</h4>
                <p className="text-sm text-muted-foreground">
                  Full access to all features including admin user management, settings, and all data operations.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Manager</h4>
                <p className="text-sm text-muted-foreground">
                  Can manage bookings, tournaments, and updates. Can view analytics and export data. Cannot manage admin
                  users.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Moderator</h4>
                <p className="text-sm text-muted-foreground">
                  Can view and moderate content. Can create and edit updates. Limited access to other features.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Support</h4>
                <p className="text-sm text-muted-foreground">
                  Can view bookings and user information. Primarily for customer support purposes. Read-only access to
                  most features.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
