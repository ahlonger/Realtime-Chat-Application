

import * as React from "react"

import { NavUser } from "@/components/sidebar/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { Moon, Sun } from "lucide-react"
import { Switch } from "@/components/ui/switch"
import CreateNewChat from "../chat/CreateNewChat"
import NewGroupChatModel from "../chat/NewGroupChatModel"
import GroupChatList from "../chat/GroupChatList"
import AddFriendModel from "../chat/AddFiendModel"
import DirectMessageList from "../chat/DirectMessageList"
import { useThemeStore } from "@/store/useThemeStore"
import { useAuthStore } from "@/store/useAuthStore"

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const {isDark,toggleTheme} = useThemeStore();
  const {user} = useAuthStore();


  return (
    <Sidebar variant="inset" {...props}>

      {/* Header */}
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild
            className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 transition-all duration-300 shadow-md">
              <div className="flex items-center justify-between w-full px-2">
                <span className="text-xl font-bold text-white tracking-tight">Mess Longer</span>
                <div className="flex items-center gap-2">
                  <Sun className="size-4 text-white/90" />
                  <Switch 
                    checked={isDark}
                    onCheckedChange={toggleTheme}
                    className="data-[size=default]:h-[18.4px] data-[size=default]:w-[32px] border-white/60 data-[state=checked]:bg-white/30 data-[state=unchecked]:bg-white/20"
                  />
                  <Moon className="size-4 text-white/90" />
                </div>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      {/* Content */}
      <SidebarContent className="beautiful-scrollbar overflow-y-auto">
        {/* new chat */}
        <SidebarGroup>
          <SidebarGroupContent>
            <CreateNewChat/>
          </SidebarGroupContent>
        </SidebarGroup>


        {/* group chat */}
        <SidebarGroup>
          <SidebarGroupLabel className="uppercase">nhóm chat</SidebarGroupLabel>

          <SidebarGroupAction title="tạo nhóm" className="cursor-poiter">
            <NewGroupChatModel/>
          </SidebarGroupAction>

          <SidebarGroupContent>
            <GroupChatList/>
          </SidebarGroupContent>
        </SidebarGroup>


        {/* direct message */}
        <SidebarGroup>
          <SidebarGroupLabel className="uppercase">bạn bè</SidebarGroupLabel>

          <SidebarGroupAction title="kết bạn" className="cursor-poiter">
            <AddFriendModel/>
          </SidebarGroupAction>

          <SidebarGroupContent>
            <DirectMessageList/>
          </SidebarGroupContent>

          </SidebarGroup>
      </SidebarContent>

      {/* Footer */}
      <SidebarFooter>
        {user && <NavUser user={user} />}
      </SidebarFooter>
    </Sidebar>
  )
}
