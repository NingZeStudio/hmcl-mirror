<script setup lang="ts">
</script>

<template>
  <section aria-labelledby="install-heading" class="bg-[#f5f5f5]">
    <div class="max-w-5xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
      <div class="flex flex-col md:flex-row items-center gap-8 md:gap-12">
        <div class="flex-1 text-center md:text-left">
          <h2 id="install-heading" class="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">自动安装</h2>
          <p class="text-gray-600 mb-4">一键创建游戏实例，自动安装 Mod 加载器和整合包</p>
          <ul class="space-y-2 text-base sm:text-lg text-gray-600">
            <li>支持导入 Curse、MultiMC、Modrinth 整合包</li>
            <li>创建游戏并安装 Fabric、Forge、LiteLoader、OptiFine、Quilt、NeoForge</li>
            <li>支持导出 HMCL、MultiMC、MCBBS 整合包</li>
          </ul>
        </div>
        <div class="flex-1">
          <img
            src="/assets/img/installer_page.webp"
            alt="HMCL 安装器界面 - 展示自动安装 Fabric 和 Forge"
            class="w-full max-w-sm mx-auto md:ml-auto rounded-lg shadow-md"
            loading="lazy"
            width="1636"
            height="1016"
          />
        </div>
      </div>
    </div>
  </section>
</template>
