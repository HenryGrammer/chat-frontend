import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import api from "@/services/api"
import { useState, type FormEvent } from "react"

const Register = () => {
    type RegisterForm = {
        name: string,
        email: string,
        password: string,
        password_confirm: string
    }

    const [registerInput, setRegisterInput] = useState<RegisterForm>({
        name: "",
        email: "",
        password: "",
        password_confirm: ""
    })
    const [errorMessage, setErrorMessage] = useState<string>("")

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        try {
            const data = await api.post("/users/store", registerInput)
            console.log(data);
            
        } catch (error) {
            
        }
    }

    return(
        <>
            <main className="h-screen flex flex-row justify-center items-center">
                <Card className="w-120 max-w-full shadow-none">
                    <CardHeader>
                        <CardTitle>Register your account</CardTitle>
                        <CardDescription>Fill-up the fields to Register</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit}>
                            <FieldGroup>
                                <Field>
                                    <FieldLabel htmlFor="email">
                                        Name <span className="text-red-500">*</span>
                                    </FieldLabel>
                                    <Input type="text" id="name" value={registerInput.name} onChange={(e) => setRegisterInput({...registerInput, name: e.target.value})}/>
                                </Field>
                                <Field>
                                    <FieldLabel htmlFor="email">
                                        Email <span className="text-red-500">*</span>
                                    </FieldLabel>
                                    <Input type="email" id="email" value={registerInput.email} onChange={(e) => setRegisterInput({...registerInput, email: e.target.value})}/>
                                </Field>
                                <Field>
                                    <FieldLabel htmlFor="password">
                                        Password <span className="text-red-500">*</span>
                                    </FieldLabel>
                                    <Input type="password" id="password" value={registerInput.password} onChange={(e) => setRegisterInput({...registerInput, password: e.target.value})} />
                                </Field>
                                <Field>
                                    <FieldLabel htmlFor="password">
                                        Confirm Password <span className="text-red-500">*</span>
                                    </FieldLabel>
                                    <Input type="password" id="confirm_password" value={registerInput.password_confirm} onChange={(e) => setRegisterInput({...registerInput, password_confirm: e.target.value})} />
                                </Field>
                                <Field>
                                    <Button type="submit">Register</Button>
                                </Field>
                            </FieldGroup>
                        </form>
                    </CardContent>
                </Card>
            </main>
        </>
    )
}

export default Register