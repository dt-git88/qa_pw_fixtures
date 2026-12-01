import { test } from '../_fixtures/fixtures';
import { signUpUser } from '../../src/ui/actions/auth/signUpUser';
import { generateNewArticleData } from '../../src/common/testData/generateNewArticleData';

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

test('Add the tag for the existing article with tags', async ({
  logger,
  articleWithOneTag,
  viewArticlePage,
  editArticlePage,
}) => {
  const newTag = generateNewArticleData(logger, 1).tags[0];

  await test.step('Open the edit article form', async () => {
    await viewArticlePage.clickEditArticleButton();
  });

  await test.step('Check the form has the existing tag', async () => {
    await editArticlePage.assertTagIsVisible(articleWithOneTag.tags[0]);
  });

  await test.step('Add the new tag', async () => {
    await editArticlePage.fillTagField(newTag);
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

  await test.step('Check the form has the existing tag', async () => {
    await editArticlePage.assertTagIsVisible(articleWithOneTag.tags[0]);
  });

  await test.step('Check the form has the new tag', async () => {
    await editArticlePage.assertTagIsVisible(newTag);
  });
});
