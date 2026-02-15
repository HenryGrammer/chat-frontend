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

const Login = () => {
    return (
        <>
            <main className="h-screen flex flex-row justify-center items-center">
                <Card className="w-120 max-w-full shadow-none">
                    <CardHeader>
                        <CardTitle>Login to your account</CardTitle>
                        <CardDescription>Enter your credentials below to login your account</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form action="">
                            <FieldGroup>
                                <Field>
                                    <FieldLabel htmlFor="email">
                                        Email
                                    </FieldLabel>
                                    <Input type="text" id="email" />
                                    {/* <FieldError>Choose another username.</FieldError> */}
                                </Field>
                                <Field>
                                    <FieldLabel htmlFor="password">
                                        Password
                                    </FieldLabel>
                                    <Input type="password" id="password" />
                                </Field>
                                <Field>
                                    <p className="text-right font-semibold text-sm tracking-tight"><a href="javascript:void(0)">Forgot password</a></p>
                                </Field>
                                <Field>
                                    <Button type="submit">Login</Button>
                                    <p className="font-semibold text-sm text-center">Does not have account? <a href="#">Register here</a></p>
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