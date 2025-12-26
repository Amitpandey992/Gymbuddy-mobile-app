import { ApplicationVerifier } from "firebase/auth";

export class ReactNativeRecaptchaVerifier implements ApplicationVerifier {
    type = "recaptcha";

    verify(): Promise<string> {
        return Promise.resolve("rn-recaptcha-token");
    }

    reset(): void {
        // nothing required
    }

    _reset(): void {
        // Firebase calls this internally, must exist
    }
}
