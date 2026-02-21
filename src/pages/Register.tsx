import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import api from "@/services/api"
import { AxiosError } from "axios"
import { InfoIcon } from "lucide-react"
import { useState, type FormEvent } from "react"

const Register = () => {
    type RegisterForm = {
        name: string,
        email: string,
        password: string,
        password_confirm: string
    }

    type Error = {
        [k in keyof RegisterForm]?: string[]
    }

    const [registerInput, setRegisterInput] = useState<RegisterForm>({
        name: "",
        email: "",
        password: "",
        password_confirm: ""
    })
    const [errorMessage, setErrorMessage] = useState<Error>({})
    const [alertMessage, setAlertMessage] = useState<string>("")

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
            console.log(errorMessage);

        try {
            const data = await api.post("/users/store", registerInput)
            setAlertMessage("Successfully Registered")
            setErrorMessage({})
            setRegisterInput(
                { 
                    name: "",
                    email: "",
                    password: "",
                    password_confirm: ""
                }
            )
        } catch (error: unknown) {
            if (error instanceof AxiosError) {
                if (error.response?.status == 409) {
                    setAlertMessage(error.response?.data.message)
                    setErrorMessage({})
                } else {
                    const newErrorArray: Record<string, string[]> = {}
    
                    error.response?.data.errors.forEach((err: any) => {
                        if (!newErrorArray[err.path]) {
                            newErrorArray[err.path] = [];
                        }
    
                        newErrorArray[err.path].push(err.msg);
                    })
    
                    setAlertMessage("")
                    setErrorMessage(newErrorArray)
                }
            }
        }
    }

    return(
        <>
            <main className="h-screen flex flex-row justify-center items-center">
                <Card className="w-120 max-w-full shadow-none max-h-fit">
                    <div className="px-5">
                        {
                            alertMessage != ""
                            ?
                            <Alert>
                                <InfoIcon />
                                <AlertDescription>{alertMessage}</AlertDescription>
                            </Alert>
                            :
                            ""
                        }
                    </div>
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
                                    {errorMessage.name?.map((err) => (
                                        <FieldError>{err}</FieldError>
                                    ))}
                                </Field>
                                <Field>
                                    <FieldLabel htmlFor="email">
                                        Email <span className="text-red-500">*</span>
                                    </FieldLabel>
                                    <Input type="email" id="email" value={registerInput.email} onChange={(e) => setRegisterInput({...registerInput, email: e.target.value})}/>
                                    {errorMessage.email?.map((err) => (
                                        <FieldError>{err}</FieldError>
                                    ))}
                                </Field>
                                <Field>
                                    <FieldLabel htmlFor="password">
                                        Password <span className="text-red-500">*</span>
                                    </FieldLabel>
                                    <Input type="password" id="password" value={registerInput.password} onChange={(e) => setRegisterInput({...registerInput, password: e.target.value})} />
                                    {errorMessage.password?.map((err) => (
                                        <FieldError>{err}</FieldError>
                                    ))}
                                </Field>
                                <Field>
                                    <FieldLabel htmlFor="password">
                                        Confirm Password <span className="text-red-500">*</span>
                                    </FieldLabel>
                                    <Input type="password" id="confirm_password" value={registerInput.password_confirm} onChange={(e) => setRegisterInput({...registerInput, password_confirm: e.target.value})} />
                                    {errorMessage.password_confirm?.map((err) => (
                                        <FieldError>{err}</FieldError>
                                    ))}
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