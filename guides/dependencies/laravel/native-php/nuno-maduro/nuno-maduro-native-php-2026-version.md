# By Nuno Maduro (2026 Version)

---

## Introduction: Open-Sourcing NativePHP

Today we're diving into NativePHP, which is now finally open source. This is a huge step forward for the PHP and Laravel ecosystem—allowing developers to build mobile applications using the best stack on the planet: PHP and Laravel.

NativePHP has been made open source and freely available, which has generated tremendous excitement. Since the announcement at Laracon India, the community has responded enthusiastically:

- More people joining the Discord community
- New contributors making pull requests into core
- The ability for the community to help improve the project

For a long time, it was just the creators working on this. Now, the entire community can see what has been built and can help make it better and better.

> **Note:** NativePHP is a Laravel-first tool. You start with a Laravel application and install the NativePHP package via Composer. However, it's recommended to build mobile apps *with* Laravel rather than trying to turn an existing Laravel app into a mobile app.

---

## Installation and Setup

### Prerequisites

Before getting started, ensure your development environment is properly set up for iOS development:

- Xcode installed
- CocoaPods installed
- A Mac for iOS development (or appropriate setup for Android)

### Step-by-Step Installation

First, create a fresh Laravel application:

```bash
laravel new mobile-app-example
```

During the setup, you can choose your preferred front-end stack—React, Vue, or Livewire are all supported.

Install the NativePHP package:

```bash
composer require nativephp/mobile
```

Run the installation command:

```bash
php artisan native:install
```

This will prompt you for:

1. **App Bundle ID**: For local development, you can use the default (e.g., `com.yourname.app`). For production, use reverse DNS format (e.g., `com.nunomaduro.yourapp`).
2. **Platform Selection**: Choose iOS, Android, or both.

### Build Configuration

To improve your development experience with hot reloading and live module replacement, you need to configure your `vite.config.js` file:

```javascript
import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
// Import the NativePHP plugin
import nativephp from 'nativephp/mobile/plugin';

export default defineConfig({
    plugins: [
        laravel({
            input: ['resources/css/app.css', 'resources/js/app.js'],
            refresh: true,
        }),
        // Add NativePHP plugin with configuration
        nativephp({
            // Laravel-specific configuration
        })
    ],
});
```

Then, in your `package.json`, add the NativePHP build script:

```json
{
    "scripts": {
        "build": "vite build",
        "dev": "vite"
    }
}
```

For iOS development, you'll need to build with the iOS mode flag:

```bash
npm run build -- --mode=ios
```

### Running Your App

To start the development server and launch your app on a simulator:

```bash
php artisan native:run
```

Or, after installation, you can use the shortcut binary:

```bash
./native run
```

For iOS with file watching enabled:

```bash
./native run ios -W
```

The first run will take a few moments as it:

- Installs Composer dependencies
- Resolves Swift package dependencies
- Installs CocoaPods
- Builds the app for the selected simulator

> **Important:** When using the watcher (`-W` flag), changes are synced live. If you close the app on the simulator and reopen it, you should restart the watcher to ensure all changes are reflected.

---

## Understanding NativePHP Architecture

### Bifrost: The Deployment Platform

Bifrost is the SaaS platform for NativePHP, analogous to Laravel Forge for web applications. It provides:

- **Build lifecycle management**: Complete CI/CD pipeline for your NativePHP apps
- **Team collaboration**: Team members can see what others are deploying
- **App Store deployment**: Click "Ship It" to deploy directly to the App Store and Google Play
- **Cross-platform builds**: Build iOS apps from Windows machines (since you can't compile iOS apps on Windows locally)
- **GitHub integration**: Connect your repository and manage builds

### The Plugin System

Plugins are Composer packages that give your app native functionality. The plugin system was introduced to address two key issues:

1. **App bloat**: Bundling all native functionality regardless of usage increased app size
2. **App Store rejections**: Apple detects camera/microphone code in binaries and requires permission strings, even if the features aren't used

Plugins are registered via:

```bash
./native plugin:register nativephp/mobile-dialog
```

Plugins give you access to native device features including:

- Camera and microphone
- Push notifications
- Biometrics (Face ID/Touch ID)
- Share dialogs
- File system access
- Network status
- Device information

---

## Working with Plugins: Practical Examples

### Dialog Plugin

The dialog plugin provides native alerts, dialogues, and toast notifications. Here's a React implementation:

```javascript
import { dialog } from 'nativephp/mobile';

// In a React component
const MyComponent = () => {
    useEffect(() => {
        // Listen for dialog events
        dialog.on('alert', (payload) => {
            console.log('Button clicked:', payload.label);
        });
    }, []);

    const handleClick = async () => {
        const result = await dialog.alert({
            title: 'Hello!',
            message: 'Welcome to NativePHP',
            buttons: ['Done', 'No Thanks']
        });
        // result contains: { index: 0, label: 'Done', id: '...' }
    };

    return (
        <button onClick={handleClick}>
            Show Dialog
        </button>
    );
};
```

For Livewire (PHP-side interaction):

```php
use Native\Mobile\Events\Alert;
use Native\Mobile\Facades\Dialog;

class MyComponent extends Component
{
    public function showAlert()
    {
        Dialog::alert('Hello!', 'Welcome to NativePHP');
    }

    #[On('alert')]
    public function handleAlert(Alert $event)
    {
        $buttonLabel = $event->label;
        // Handle button click
    }
}
```

### Network Plugin

The network plugin detects connectivity status:

```javascript
import { network } from 'nativephp/mobile';

const checkNetwork = async () => {
    const status = await network.status();
    // status: { connected: true, type: 'wifi', expensive: false }
    
    if (!status.connected) {
        // App is offline
        dialog.alert('Offline', 'No internet connection');
    } else if (status.expensive) {
        // User is roaming or on cellular data
        dialog.confirm('Data Usage', 'You are on cellular data. Continue?');
    }
};
```

### Device Information Plugin

The device plugin provides extensive device information:

```javascript
import { device } from 'nativephp/mobile';

const getDeviceInfo = async () => {
    const info = await device.getInfo();
    // Returns: 
    // {
    //   name: 'iPhone 17 Pro Max',
    //   model: 'iPhone',
    //   manufacturer: 'Apple',
    //   osVersion: 'iOS 26.0',
    //   webViewVersion: '...',
    //   bundleId: 'com.nunomaduro.yourapp',
    //   memory: { used: 1024, total: 8192 },
    //   battery: { level: 0.85, charging: true }
    // }
};
```

---

## NativePHP Jump: Instant Mobile Testing

**Jump** is a revolutionary tool that allows instant testing on physical devices without complex setup.

### How It Works

1. **Install the Jump app** from TestFlight (iOS) or Google Play (Android)
2. **Run the Jump command** in your project:

```bash
php artisan native:jump
```

1. **Scan the QR code** displayed in your browser with the Jump app
2. **Instant preview** appears on your physical device

### Team Collaboration with Bifrost Integration

When using Bifrost with Jump:

- Your Bifrost account automatically connects
- All team members can preview builds from different branches
- Development builds appear instantly on connected devices
- No need for Apple Developer accounts or certificate management

The Jump app pulls from GitHub in real-time, showing all available branches. Simply select a branch, click "Download and Run," and the build appears on your device.

---

## Mimi: AI-Powered App Generation

**Mimi** is a V0/Bolt.new-style AI vibe coding engine built directly into Bifrost. It enables:

- **AI-powered app generation**: Describe what you want, and Mimi builds it
- **GitHub synchronization**: Automatically pushes generated code to your repository
- **Branch management**: Create new branches from generated apps
- **QR code preview**: Instantly preview AI-generated apps on your device
- **Direct deployment**: Build all the way to the App Store from the AI-generated code

### How to Use Mimi

1. Have an active Bifrost subscription
2. Provide your Cloud Code API key
3. Describe what you want to build (e.g., "Build me an app that showcases Nuno Maduro the YouTuber and PHP developer")
4. Mimi generates the complete Laravel/NativePHP application
5. Preview via Jump QR code
6. Sync to GitHub and deploy through Bifrost

---

## Technical Deep Dive: How NativePHP Works

### The "God Method"

NativePHP uses a single unified method for all native communication:

Before, NativePHP had 50+ separate functions for different native features. Now, there's one function: `nativephp_call`.

```php
// Internal implementation (not called directly by developers)
nativephp_call('function_name', $parameters);
```

**How it works:**

1. PHP is compiled for iOS and Android with a custom extension
2. Inside the extension, there's a bridge registration mechanism
3. When the app boots, all registered plugin functions are registered
4. The `nativephp_call` function accepts a function name and JSON-encoded parameters
5. The device executes the requested native function and returns the result

This approach gives NativePHP full access to everything the device can do:

- Camera and microphone
- Face detection with ML Kit
- AI models (online or offline)
- Any native device capability

### Performance Considerations

**NativePHP vs React Native:**

React Native uses JSI (JavaScript Interface) which creates a JavaScript virtual machine that shares memory with C++—allowing JS and C++ to read/write simultaneously. However, it still relies on a virtual machine.

**NativePHP's approach:**

PHP is a wrapper around C. Both Android and iOS are native to C. NativePHP's extension can carve out its own memory and do the same thing as React Native—without a virtual machine.

**Future plans:** The team plans to implement full native components and memory-sharing capabilities within the PHP extension by the end of the year.

### SQLite Database Management

NativePHP ships with a SQLite database for local data storage:

```php
// Database configuration
'connections' => [
    'sqlite' => [
        'driver' => 'sqlite',
        'database' => database_path('app.sqlite'),
        'foreign_key_constraints' => true,
    ],
],
```

**Important:** The database must live outside the Laravel application bundle. This ensures:

1. User data persists when apps are updated
2. Over-the-air updates don't overwrite user databases
3. Migrations run correctly across versions

### Safe Area Handling

NativePHP provides a `nativephp-safe-area` CSS class to handle device notches, cameras, and other hardware features:

```blade
<body class="nativephp-safe-area">
    <!-- Your app content -->
</body>
```

This class:

- Detects device notch/camera placement
- Converts hardware offsets to CSS pixels
- Handles device rotation automatically
- Reinjects CSS on orientation changes

---

## Best Practices and Recommendations

### Start Fresh

Don't try to convert an existing Laravel web app into a mobile app. Instead, build mobile apps *with* Laravel. This creates a cleaner architecture and better mobile experience.

### Use Plugins for Native Features

```bash
# Install a plugin
composer require nativephp/mobile-dialog

# Register the plugin
./native plugin:register nativephp/mobile-dialog
```

### Leverage Livewire for PHP-First Development

If you prefer working primarily in PHP, use Livewire for your NativePHP apps:

```php
use Native\Mobile\Facades\Dialog;

class MyComponent extends Component
{
    public function showAlert()
    {
        Dialog::alert('Hello!', 'Welcome to NativePHP');
    }
    
    #[On('alert')]
    public function handleAlert(Alert $event)
    {
        // Handle native dialog callback in PHP
    }
}
```

### Use Bifrost for Production

While you can compile apps manually, Bifrost handles:

- Certificate management
- App Store provisioning
- Build automation
- Team collaboration
- CI/CD integration

---

## The Future of NativePHP

### Upcoming Features

1. **Full native UI components**: Currently, HTML is rendered in a WebView. The team is working on converting HTML to actual native components.
2. **Memory sharing**: Direct PHP-to-native memory communication without a virtual machine
3. **Desktop builds**: Support for desktop applications coming within the month
4. **Third-party plugin marketplace**: Developers can create and sell plugins
5. **Boost guidelines v3**: Improved AI assistance for NativePHP development

### Community and Support

NativePHP is now fully open source and relies on community support. The team is seeking:

- Partners for consulting and collaboration
- Contributors to the core project
- Plugin developers for the marketplace
- Support through Bifrost subscriptions

---

## Quick Reference: Common Commands

```bash
# Create a new Laravel app
laravel new my-mobile-app

# Install NativePHP
composer require nativephp/mobile

# Run installation wizard
php artisan native:install

# Start development with watcher
./native run ios -W

# Register a plugin
./native plugin:register nativephp/mobile-dialog

# Use Jump for physical device testing
php artisan native:jump
```

---

## Conclusion

NativePHP brings the Laravel ecosystem to mobile development, allowing developers to build truly native mobile applications using the tools they already know and love. With its open-source release, robust plugin system, deployment platform (Bifrost), instant testing (Jump), and AI-powered generation (Mimi), NativePHP is democratizing mobile development for the PHP community.

The project's creators are committed to making NativePHP as frictionless and developer-friendly as the Laravel ecosystem itself, with plans for full native components and even deeper performance optimizations on the horizon.
