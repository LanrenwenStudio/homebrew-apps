cask "tiny-status" do
  version "0.1.0"
  sha256 "PENDING_LOCAL_RELEASE_SHA256"

  url "https://github.com/LanrenwenStudio/homebrew-apps/releases/download/tiny-status-v#{version}/tiny-status-#{version}.dmg"
  name "TinyStatus"
  desc "Native macOS menu bar system monitor and fan controller for Apple Silicon"
  homepage "https://tinystatus.lanrenwen.com/"

  depends_on macos: :sonoma
  depends_on arch: :arm64

  app "TinyStatus.app"

  uninstall script: {
    executable:   "#{appdir}/TinyStatus.app/Contents/MacOS/TinyStatus",
    args:         ["--tinystatus-unregister-helper"],
    must_succeed: false,
  },
            quit: "com.lanrenwen.tinystatus"
end
