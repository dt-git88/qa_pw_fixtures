import { test } from '../_fixtures/fixtures';
import { signUpUser } from '../../src/ui/actions/auth/signUpUser';

test.beforeEach(
  async ({
    page,
    user,
    articleWithOneTag,
    homePage,
    createArticlePage,
    viewArticlePage,
  }) => {
    await signUpUser(page, user);
    await homePage.clickNewArticleLink();
    await createArticlePage.submitCreateArticleForm(articleWithOneTag);
    await viewArticlePage.assertArticleTitleIsVisible(articleWithOneTag.title);
  },
);

test('Remove an article tag for the existing article with tag', async ({
  articleWithOneTag,
  viewArticlePage,
  editArticlePage,
}) => {
  const tag = articleWithOneTag.tags[0];

  await test.step('Open the edit article form', async () => {
    await viewArticlePage.clickEditArticleButton();
  });

  await test.step('Check the form has the tag', async () => {
    await editArticlePage.assertTagIsVisible(tag);
  });

  await test.step('Remove the tag', async () => {
    await editArticlePage.removeTag(tag);
  });

  await test.step('Update the article', async () => {
    await editArticlePage.clickUpdateArticleButton();
  });

  await test.step('Reload the article page', async () => {
    await viewArticlePage.reloadArticlePage();
  });

  await test.step('Open the edit article form again', async () => {
    await viewArticlePage.clickEditArticleButton();
  });

  await test.step('Check the form does not have the tag', async () => {
    await editArticlePage.assertTagIsNotVisible(tag);
  });
});
