import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Item, ItemActions, ItemContent, ItemDescription, ItemMedia, ItemTitle } from "@/components/ui/item"
import defaultImage from "../assets/image/user.png"
import { Avatar, AvatarImage } from "@radix-ui/react-avatar"
import { Textarea } from "@/components/ui/textarea"
import { LuCirclePlus, LuSend, LuLogOut, LuMessageCirclePlus, LuEllipsis } from "react-icons/lu";
import { Button } from "@/components/ui/button"
import { Label } from "@radix-ui/react-label"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import api from "@/services/api"
import { useNavigate } from "react-router"
import { useEffect, useState } from "react"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox"

const Chat = () => {
    type User = {
        name: string,
        email: string,
        role: string,
        status: string,
        id: number
    }
    const [users, setUsers] = useState<User[]>([])
    const [search, setSearch] = useState<string>("")

    const navigate = useNavigate()
    const handleLogout = async () => {
        try {
            await api.post("/auth/logout")
            navigate("/")

        } catch (error) {
            console.error(error);
        }
    }
    
    useEffect(() => {
        const fetchUser = async () => {
            try {
                const response = await api.get("/users")
                setUsers(response.data)
            } catch (error) {
                console.error(error);
            }
            
        }

        fetchUser()
    }, [])

    const searchResult = users.filter((user) => {
        return user.name.toLowerCase().includes(search.toLowerCase())
    })

    return (
        <>
            <main className="h-screen max-h-screen w-screen max-w-screen flex flex-row gap-x-1 overflow-hidden p-4">
                <Card className="flex-1 shadow-none min-w-80">
                    <CardHeader>
                        <div className="flex flex-row justify-between">
                            <CardTitle className="text-lg mb-2 font-semibold tracking-tight">
                                Messages
                            </CardTitle>

                            <div>
                                <Button type="button" size="sm" variant="outline" className="rounded-full mx-1">
                                    <LuMessageCirclePlus />
                                </Button>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button type="button" size="sm" variant="outline" className="rounded-full bg-black text-white">
                                            <LuEllipsis />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent>
                                            <DropdownMenuGroup>
                                                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                                            </DropdownMenuGroup>
                                            <DropdownMenuGroup>
                                            <DropdownMenuSeparator />
                                                <DropdownMenuItem  onClick={() => handleLogout()}>
                                                    <LuLogOut />
                                                    Logout
                                                </DropdownMenuItem>
                                            </DropdownMenuGroup>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </div>                            
                        </div>
                        {/* <Input type="search" placeholder="Search"></Input> */}
                        <Combobox>
                            <ComboboxInput type="search" placeholder="Search here..." onChange={(e) => setSearch(e.target.value)}></ComboboxInput>
                            <ComboboxContent>
                                <ComboboxList>
                                    {
                                        searchResult.length 
                                        ?
                                        searchResult.map((user) => (
                                            <ComboboxItem key={user.id} value={user.name}>{user.name}</ComboboxItem>
                                        ))
                                        :
                                        <ComboboxEmpty>No results found</ComboboxEmpty>
                                    }
                                </ComboboxList>
                            </ComboboxContent>
                        </Combobox>
                    </CardHeader>
                    <CardContent className="p-0 overflow-y-auto overscroll-auto">
                        <Item className="hover:bg-gray-100">
                            <ItemMedia>
                                <Avatar>
                                    <AvatarImage src={defaultImage} className="h-10"></AvatarImage>
                                </Avatar>
                            </ItemMedia>
                            <ItemContent>
                                <ItemTitle>
                                    John Doe
                                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                                </ItemTitle>
                                <ItemDescription className="font-semibold text-black max-w-35 truncate line-clamp-1">What are you doing? asdasdasdjasdhasgdhgsadhaskjdkjashdkj</ItemDescription>
                            </ItemContent>
                            <ItemActions className="flex flex-col content-between">
                                <p className="text-gray-400 text-xs font-semibold">Just now</p>
                            </ItemActions>
                        </Item>
                    </CardContent>
                </Card>
                <Card className="flex-3 shadow-none p-0 gap-0">
                    <CardHeader className="p-0 m-0">
                        <Item>
                            <ItemMedia>
                                <Avatar>
                                    <AvatarImage src={defaultImage} className="h-10"></AvatarImage>
                                </Avatar>
                            </ItemMedia>
                            <ItemContent>
                                <ItemTitle>John Doe</ItemTitle>
                                <ItemDescription>
                                    Active now
                                </ItemDescription>
                            </ItemContent>
                        </Item>
                    </CardHeader>
                    <CardContent className="h-full flex flex-col gap-y-2 p-3 space-y-3">
                        <div className="grow overflow-y-auto h-100">
                            <Item>
                                <ItemMedia>
                                    <Avatar>
                                        <AvatarImage src={defaultImage} className="h-10"></AvatarImage>
                                    </Avatar>
                                </ItemMedia>
                                <ItemContent>
                                    <ItemTitle>John Doe</ItemTitle>
                                    <ItemDescription className="w-135 max-w-135 h-max line-clamp-0">
                                        Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source. Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of "de Finibus Bonorum et Malorum" (The Extremes of Good and Evil) by Cicero, written in 45 BC. This book is a treatise on the theory of ethics, very popular during the Renaissance. The first line of Lorem Ipsum, "Lorem ipsum dolor sit amet..", comes from a line in section 1.10.32.

                                        The standard chunk of Lorem Ipsum used since the 1500`s is reproduced below for those interested. Sections 1.10.32 and 1.10.33 from "de Finibus Bonorum et Malorum" by Cicero are also reproduced in their exact original fo`rm, accompanied by English versions from the 1914 translation by H. Rackham.
                                    </ItemDescription>
                                </ItemContent>
                            </Item>                        
                            <Item dir="rtl">
                                <ItemMedia>
                                    <Avatar>
                                        <AvatarImage src={defaultImage} className="h-10"></AvatarImage>
                                    </Avatar>
                                </ItemMedia>
                                <ItemContent>
                                    <ItemTitle>You</ItemTitle>
                                    <ItemDescription className="w-135 max-w-135 h-max line-clamp-0">
                                        Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source. Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of "de Finibus Bonorum et Malorum" (The Extremes of Good and Evil) by Cicero, written in 45 BC. This book is a treatise on the theory of ethics, very popular during the Renaissance. The first line of Lorem Ipsum, "Lorem ipsum dolor sit amet..", comes from a line in section 1.10.32.

                                        The standard chunk of Lorem Ipsum used since the 1500`s is reproduced below for those interested. Sections 1.10.32 and 1.10.33 from "de Finibus Bonorum et Malorum" by Cicero are also reproduced in their exact original fo`rm, accompanied by English versions from the 1914 translation by H. Rackham.
                                    </ItemDescription>
                                </ItemContent>
                            </Item>
                        </div>
                        <div className="flex flex-row justify-center items-center gap-2">
                            <Label htmlFor="uploadFile" className="hover:text-primary">
                                <LuCirclePlus className="text-3xl"/>
                            </Label>
                            <Input type="file" id="uploadFile" className="hidden" />
                            <div className="relative w-full">
                                <Textarea placeholder="Write a message" className="h-5 resize-none pr-12" />
                                <Button type="submit" className="absolute right-3 top-4">
                                    <LuSend />
                                </Button>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </main>
        </>
    )
}

export default Chat