<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { useQuasar } from 'quasar';
import { getCurrentUser, hasPermission } from '../utils/permissions';
import { PermissionType } from '../types';
import type { User } from '../types';

const $q = useQuasar();
const router = useRouter();

const leftDrawerOpen = ref(false);

// Carrega usuário diretamente do localStorage
const user = computed<User | null>(() => getCurrentUser());

const menuItems = computed(() => [
  {
    title: 'Dashboard',
    icon: 'dashboard',
    route: '/dashboard',
    visible: true,
  },
  {
    title: 'Funcionários',
    icon: 'group',
    route: '/employees',
    visible: hasPermission(PermissionType.VISUALIZAR_FUNCIONARIO),
  },
  {
    title: 'Usuários',
    icon: 'admin_panel_settings',
    route: '/users',
    visible: hasPermission(PermissionType.VISUALIZAR_USUARIO),
  },
]);

const visibleMenuItems = computed(() => menuItems.value.filter(item => item.visible));

const toggleLeftDrawer = () => {
  leftDrawerOpen.value = !leftDrawerOpen.value;
};

const handleLogout = () => {
  $q.dialog({
    title: 'Confirmar Logout',
    message: 'Deseja realmente sair do sistema?',
    cancel: true,
    persistent: true,
  }).onOk(() => {
    localStorage.removeItem('auth_user');
    localStorage.removeItem('auth_token');
    router.push('/login');
    $q.notify({
      type: 'positive',
      message: 'Logout realizado com sucesso',
      position: 'top',
    });
  });
};

const navigateTo = (route: string) => {
  router.push(route);
};
</script>

<template>
  <q-layout view="lHh Lpr lFf">
    <q-header elevated class="bg-primary text-white">
      <q-toolbar>
        <q-btn flat dense round icon="menu" aria-label="Menu" @click="toggleLeftDrawer" />

        <q-toolbar-title class="text-weight-bold">
          SRF - Sistema de Registro de Funcionário
        </q-toolbar-title>

        <q-btn flat round dense icon="person">
          <q-menu>
            <q-list style="min-width: 200px">
              <q-item>
                <q-item-section>
                  <q-item-label class="text-weight-bold">{{ user?.fullName }}</q-item-label>
                  <q-item-label caption>{{ user?.email }}</q-item-label>
                </q-item-section>
              </q-item>
              <q-separator />
              <q-item v-close-popup clickable @click="handleLogout">
                <q-item-section avatar>
                  <q-icon name="logout" />
                </q-item-section>
                <q-item-section>Sair</q-item-section>
              </q-item>
            </q-list>
          </q-menu>
        </q-btn>
      </q-toolbar>
    </q-header>

    <q-drawer v-model="leftDrawerOpen" show-if-above bordered>
      <div class="q-pa-md">
        <div class="text-h6 text-weight-bold text-primary">Menu</div>
        <div class="text-caption text-grey-7">Navegação</div>
      </div>

      <q-separator />

      <q-list>
        <q-item
          v-for="item in visibleMenuItems"
          :key="item.title"
          v-ripple
          clickable
          :active="$route.path === item.route"
          active-class="bg-primary text-white"
          @click="navigateTo(item.route)"
        >
          <q-item-section avatar>
            <q-icon :name="item.icon" />
          </q-item-section>
          <q-item-section>
            <q-item-label>{{ item.title }}</q-item-label>
          </q-item-section>
        </q-item>
      </q-list>

      <q-separator />

      <div class="q-pa-md text-caption text-grey-7">
        <div><strong>Usuário:</strong> {{ user?.username }}</div>
        <div class="q-mt-xs">
          <strong>Permissões:</strong>
          {{ user?.permissions?.length || 0 }}
        </div>
      </div>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>
