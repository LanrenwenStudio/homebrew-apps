cask "paw-far" do
  version "0.2.0"
  sha256 "8d2ded167e50126e68da20a7c5cb4f8b8358a80ca717614ccad20f775e9bd8ed"

  url "https://github.com/LanrenwenStudio/homebrew-apps/releases/download/paw-far-v#{version}/paw-far-#{version}.dmg"
  name "PawFar"
  desc "Tactile eye-rest paw companion for your Mac menu bar"
  homepage "https://pawfar.lanrenwen.com/"

  depends_on macos: ">= :sonoma"

  app "PawFar.app"

  uninstall quit: "com.lanrenwen.pawfar"

  zap trash: [
    "~/Library/Preferences/com.lanrenwen.pawfar.plist",
  ]
end
