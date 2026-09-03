import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";

// Reference-only: shadcn/ui's generated dialog + tabs, used purely to read
// and compare against the hand-built versions in src/playground. Not wired
// into the main app UI.
export function ShadcnDemo() {
  return (
    <div style={{ padding: 24 }}>
      <Dialog>
        <DialogTrigger asChild>
          <Button>Open shadcn dialog</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete item</DialogTitle>
            <DialogDescription>This action can't be undone.</DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>

      <Tabs defaultValue="apple" style={{ marginTop: 24 }}>
        <TabsList>
          <TabsTrigger value="apple">Apple</TabsTrigger>
          <TabsTrigger value="banana">Banana</TabsTrigger>
        </TabsList>
        <TabsContent value="apple">Apples float in water.</TabsContent>
        <TabsContent value="banana">Bananas are berries.</TabsContent>
      </Tabs>
    </div>
  );
}
