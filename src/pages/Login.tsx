import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import api from "@/services/api"
import { AxiosError } from "axios"
import { InfoIcon } from "lucide-react"
import { useState, type FormEvent } from "react"
import { Link, useNavigate } from "react-router"

const Login = () => {
    type Login = {
        email: string,
        password: string
    }

    type Error = {
        path?: string
        msg?: string
    }
    
    type ErrorResponse = {
        errors: Error[]
    }

    const [login, setLogin] = useState<Login>({email: "", password: ""})
    const [fieldError, setFieldError] = useState<Error[]>([])
    const [alertMessage, setAlertMessage] = useState<string>("")

    const navigate = useNavigate()

    const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        
        try {
            await api.post("/auth/login", login)
            
            navigate("/home")
            setFieldError([])
            setAlertMessage("")
        } catch (error: unknown) {
            if (error instanceof AxiosError) {
                if (error.response?.status == 400) {
                    setAlertMessage(error.response.data.message)
                    setFieldError([])
                }
                else {
                    const axiosError = error as AxiosError<ErrorResponse>
                    const formattedError = axiosError.response?.data.errors.map((err) => ({
                        path: err.path,
                        msg: err.msg
                    })) ?? []
    
                    setFieldError(formattedError)
                }
            }
        }
    }
    
    return (
        <>
            <main className="h-screen flex flex-row justify-center items-center">
                <Card className="w-120 max-w-full shadow-none">
                    <div className="px-5">
                        {
                            alertMessage != ""
                            ?
                            <Alert variant="destructive">
                                <InfoIcon />
                                <AlertTitle>Whoops Error!</AlertTitle>
                                <AlertDescription>{alertMessage}</AlertDescription>
                            </Alert>
                            :
                            ""
                        }
                    </div>
                    <CardHeader>
                        <CardTitle>Login to your account</CardTitle>
                        <CardDescription>Enter your credentials below to login your account</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleLogin}>
                            <FieldGroup>
                                <Field>
                                    <FieldLabel htmlFor="email">
                                        Email
                                    </FieldLabel>
                                    <Input type="text" id="email" value={login.email} onChange={(e) => setLogin({...login, email: e.target.value})}/>
                                    {
                                        fieldError.map((error) => (
                                            error.path == "email" 
                                            ? 
                                            <FieldError>{error.msg}</FieldError>
                                            : ""
                                        ))
                                    }
                                </Field>
                                <Field>
                                    <FieldLabel htmlFor="password">
                                        Password
                                    </FieldLabel>
                                    <Input type="password" id="password" value={login.password} onChange={(e) => setLogin({...login, password: e.target.value})}/>
                                    {
                                        fieldError.map((error) => (
                                            error.path == "password" 
                                            ? 
                                            <FieldError>{error.msg}</FieldError>
                                            : ""
                                        ))
                                    }
                                </Field>
                                <Field>
                                    <p className="text-right font-semibold text-sm tracking-tight"><a href="javascript:void(0)">Forgot password</a></p>
                                </Field>
                                <Field>
                                    <Button type="submit">Login</Button>
                                        <p className="font-semibold text-sm text-center text-muted-foreground">Does not have account? 
                                            <span className="ml-1 text-black text-sm">
                                                <Link to="/register">
                                                    Register here
                                                </Link>
                                            </span>
                                        </p>
                                </Field>
                            </FieldGroup>
                        </form>
                    </CardContent>
                </Card>
            </main>
        </>
    )
}

export default Login