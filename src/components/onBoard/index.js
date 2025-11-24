
import { Tabs, TabsList } from "@/components/ui/tabs";
export default function OnBoard() {
    return (
    <div>
      <Tabs>
        <div className="w-full">
          <div className="border-b border-gray-200 px-4 py-2">
            <h1>Welcome to the Onboarding Page</h1>
            <TabsList className="mt-4 flex space-x-2 border-b">
              <Tabs.Trigger value="candidate"> Candidate</Tabs.Trigger>
              <Tabs.Trigger value="employer"> Employer</Tabs.Trigger>
            </TabsList>
          </div>
        </div>
      </Tabs>
    </div>
  );
}