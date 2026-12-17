import CryptoKit
import ExpoModulesCore
import Foundation
import GoogleSignIn

// RNGoogleSignin's JS signIn only forwards a login hint and scopes. Use the
// same installed SDK and URL handler, with GoogleCredential.swift's nonce.
public final class KristyIdentityModule: Module {
  public func definition() -> ModuleDefinition {
    Name("KristyIdentity")

    Function("sha256") { (value: String) -> [Int] in
      SHA256.hash(data: Data(value.utf8)).map { Int($0) }
    }

    AsyncFunction("googleToken") { (nonce: String, promise: Promise) in
      Task { @MainActor in
        guard let id = Bundle.main.object(forInfoDictionaryKey: "GIDClientID") as? String,
              !id.isEmpty else {
          promise.reject("ERR_GOOGLE_CONFIG", "Missing GIDClientID")
          return
        }
        guard let presenter = self.appContext?.utilities?.currentViewController() else {
          promise.reject("ERR_GOOGLE_PRESENTATION", "No presenting view controller")
          return
        }
        do {
          let google = GIDSignIn.sharedInstance
          google.configuration = GIDConfiguration(clientID: id)
          let result = try await google.signIn(
            withPresenting: presenter, hint: nil, additionalScopes: nil, nonce: nonce
          )
          guard let token = result.user.idToken?.tokenString else {
            google.signOut()
            promise.reject("ERR_GOOGLE_TOKEN", "Missing Google identity token")
            return
          }
          promise.resolve(token)
        } catch let error as NSError {
          if error.domain == "com.google.GIDSignIn" && error.code == -5 {
            promise.resolve(nil)
          } else {
            promise.reject(error)
          }
        }
      }
    }
  }
}
