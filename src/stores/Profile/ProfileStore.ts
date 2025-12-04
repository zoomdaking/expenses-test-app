import { types, addDisposer, onAction } from 'mobx-state-tree';
import { Profile } from '@local-types/store';

export const ProfileModel = types.model('Profile', {
  id: types.identifier,
  name: types.string,
});

export const ProfileStore = types
  .model('ProfileStore', {
    profile: types.maybeNull(ProfileModel),
    hydrated: types.optional(types.boolean, false),
  })
  .views(self => ({
    get isAuthenticated() {
      return self.profile !== null;
    },
    get displayName() {
      return self.profile?.name || 'Guest';
    },
  }))
  .actions(self => ({
    setProfile(profile: Profile) {
      self.profile = ProfileModel.create(profile);
    },
    clearProfile() {
      self.profile = null;
    },
    hydrate(data: any) {
      self.profile = data;
      self.hydrated = true;
    },
  }))
  .actions(self => ({
    afterCreate() {
      if (!self.profile) {
        self.setProfile({
          id: '1',
          name: 'Charlotte',
        });
      }
    },
  }));
