cask "paw-far" do
  version "0.3.1"
  sha256 "ecfda447d3f0415d0311949c6a7d8bd97524ac82c1c835eb9df7296fff7c58da"

  url "https://github.com/LanrenwenStudio/homebrew-apps/releases/download/paw-far-v#{version}/paw-far-#{version}.dmg"
  name "PawFar"
  desc "Tactile eye-rest paw companion for your Mac menu bar"
  homepage "https://pawfar.lanrenwen.com/"

  depends_on macos: :sonoma

  app "PawFar.app"

  uninstall quit: "com.lanrenwen.pawfar"

  zap trash: [
    "~/Library/Preferences/com.lanrenwen.pawfar.plist",
  ]
end
