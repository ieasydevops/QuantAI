package plugin

import (
	"context"
	"errors"
	"fmt"
	"log"
	"os"
	"path/filepath"
	"plugin"
	"sync"
)

// PluginManager 插件管理器
type PluginManager struct {
	plugins      map[string]PluginInterface
	pluginDir    string
	mu           sync.RWMutex
	context      context.Context
	cancel       context.CancelFunc
}

// NewPluginManager 创建新的插件管理器
func NewPluginManager(pluginDir string) *PluginManager {
	ctx, cancel := context.WithCancel(context.Background())

	return &PluginManager{
		plugins:      make(map[string]PluginInterface),
		pluginDir:    pluginDir,
		context:      ctx,
		cancel:       cancel,
	}
}

// Start 启动插件管理器
func (pm *PluginManager) Start() error {
	// 确保插件目录存在
	if err := os.MkdirAll(pm.pluginDir, 0755); err != nil {
		return fmt.Errorf("failed to create plugin directory: %w", err)
	}

	// 加载插件
	if err := pm.loadPlugins(); err != nil {
		return fmt.Errorf("failed to load plugins: %w", err)
	}

	log.Println("Plugin manager started successfully")
	return nil
}

// Stop 停止插件管理器
func (pm *PluginManager) Stop() error {
	pm.cancel()

	// 销毁所有插件
	pm.mu.Lock()
	defer pm.mu.Unlock()

	for name, plugin := range pm.plugins {
		plugin.Destroy(pm.context)
		delete(pm.plugins, name)
	}

	log.Println("Plugin manager stopped successfully")
	return nil
}

// loadPlugins 加载插件目录中的所有插件
func (pm *PluginManager) loadPlugins() error {
	files, err := filepath.Glob(filepath.Join(pm.pluginDir, "*.so"))
	if err != nil {
		return err
	}

	for _, file := range files {
		if err := pm.loadPlugin(file); err != nil {
			log.Printf("Warning: failed to load plugin %s: %v", file, err)
			continue
		}
	}

	return nil
}

// loadPlugin 加载单个插件
func (pm *PluginManager) loadPlugin(pluginPath string) error {
	// 打开插件文件
	p, err := plugin.Open(pluginPath)
	if err != nil {
		return err
	}

	// 查找插件入口点
	symbol, err := p.Lookup("NewPlugin")
	if err != nil {
		return err
	}

	// 断言为插件创建函数
	newPlugin, ok := symbol.(func() PluginInterface)
	if !ok {
		return errors.New("invalid plugin entry point")
	}

	// 创建插件实例
	pluginInstance := newPlugin()

	// 初始化插件
	config := pm.getPluginConfig(pluginInstance.Name())
	if err := pluginInstance.Initialize(pm.context, config); err != nil {
		return fmt.Errorf("failed to initialize plugin: %w", err)
	}

	// 注册插件
	pm.mu.Lock()
	pm.plugins[pluginInstance.Name()] = pluginInstance
	pm.mu.Unlock()

	log.Printf("Successfully loaded plugin: %s v%s", pluginInstance.Name(), pluginInstance.Version())
	return nil
}

// GetPlugin 获取插件实例
func (pm *PluginManager) GetPlugin(name string) (PluginInterface, error) {
	pm.mu.RLock()
	defer pm.mu.RUnlock()

	plugin, exists := pm.plugins[name]
	if !exists {
		return nil, fmt.Errorf("plugin %s not found", name)
	}

	return plugin, nil
}

// ListPlugins 列出所有插件
func (pm *PluginManager) ListPlugins() []PluginInfo {
	pm.mu.RLock()
	defer pm.mu.RUnlock()

	var plugins []PluginInfo
	for _, plugin := range pm.plugins {
		healthy, _ := plugin.HealthCheck(pm.context)
		plugins = append(plugins, PluginInfo{
			Name:               plugin.Name(),
			Version:            plugin.Version(),
			Description:        plugin.Description(),
			ConfigurableParams: plugin.GetConfigurableParams(),
			Healthy:            healthy,
			LastUpdated:        "", // TODO: 实现
		})
	}

	return plugins
}

// ExecutePlugin 执行插件
func (pm *PluginManager) ExecutePlugin(ctx context.Context, pluginName string, input *PluginInput) (*PluginOutput, error) {
	plugin, err := pm.GetPlugin(pluginName)
	if err != nil {
		return nil, err
	}

	return plugin.Process(ctx, input)
}

// getPluginConfig 获取插件配置
func (pm *PluginManager) getPluginConfig(pluginName string) map[string]interface{} {
	// TODO: 从配置文件或数据库中获取插件配置
	return make(map[string]interface{})
}

// ReloadPlugin 重新加载插件
func (pm *PluginManager) ReloadPlugin(pluginName string) error {
	pm.mu.Lock()
	defer pm.mu.Unlock()

	// 销毁旧插件
	if plugin, exists := pm.plugins[pluginName]; exists {
		plugin.Destroy(pm.context)
		delete(pm.plugins, pluginName)
	}

	// 重新加载插件
	pluginPath := filepath.Join(pm.pluginDir, pluginName+".so")
	if err := pm.loadPlugin(pluginPath); err != nil {
		return fmt.Errorf("failed to reload plugin: %w", err)
	}

	return nil
}

// UnloadPlugin 卸载插件
func (pm *PluginManager) UnloadPlugin(pluginName string) error {
	pm.mu.Lock()
	defer pm.mu.Unlock()

	plugin, exists := pm.plugins[pluginName]
	if !exists {
		return fmt.Errorf("plugin %s not found", pluginName)
	}

	plugin.Destroy(pm.context)
	delete(pm.plugins, pluginName)

	return nil
}
